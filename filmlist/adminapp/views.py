from re import search
from django.contrib import messages
from django.db.models import Sum, Count
from django.shortcuts import get_object_or_404, render, redirect
from django.contrib.auth import authenticate, login, logout
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.decorators import api_view, permission_classes
from django.http import JsonResponse
from urllib3 import request
from .models import User
from .models import Movies, WatchList, WatchHistory
from .serializers import MovieSerializer, WatchListSerializer
from .serializers import WatchHistorySerializer
from .models import UserProfile, User
from .serializers import UserProfileSerializer
from rest_framework.authtoken.models import Token
from django.contrib.auth.decorators import login_required
from django.core.paginator import Paginator


def Adminlogin(request):

    if request.method == "POST":

        email = request.POST.get("email")
        password = request.POST.get("password")
        print(email,password)

        user = authenticate(
            email=email,
            password=password
        )

        if user is not None and user.is_admin:

            login(request, user)

            return redirect("home")

        else:

            return render(
                request,
                "adminlogin.html",
                {
                    "message":"Invalid Username or Password"
                }
            )

    return render(request,"adminlogin.html")

@login_required
def home(request):

    
    context = {

        "total_movies": Movies.objects.count(),

        "total_users": User.objects.count(),

        "total_views": WatchHistory.objects.count(),

        "total_watchlist": WatchList.objects.count(),

        "recent_movies": Movies.objects.order_by("-views")[:5],

        "recent_history": WatchHistory.objects.select_related(
            "user",
            "movie"
        ).order_by("-watched_at")[:5],

    }

    return render(request, "home.html", context)

def history(request):
    return render(request, 'history.html')


def movie_player(request, id):

    movie = get_object_or_404(Movies, id=id)

    return render(
        request,
        "movie_player.html",
        {
            "movie": movie
        }
    )

@login_required
def moviesreport(request):

    search = request.GET.get("search")

    movies = Movies.objects.all().order_by("-id")

    if search:
        movies = movies.filter(title__icontains=search)

    total_movies = movies.count()

    total_views = movies.aggregate(total=Sum("views"))["total"] or 0

    paginator = Paginator(movies, 5)   # Show 5 movies per page

    page_number = request.GET.get("page")

    page_obj = paginator.get_page(page_number)

    context = {
        "page_obj": page_obj,
        "total_movies": total_movies,
        "total_views": total_views,
        "search": search,
    }

    return render(request, "moviesreport.html", context)


@login_required
def createmovie(request):

    if request.method == "POST":
        Movies.objects.create(
            title=request.POST.get("title"),
            description=request.POST.get("description"),
            category=request.POST.get("category"),
            thumbnail=request.FILES.get("thumbnail"),
            video_file=request.FILES.get("video_file"),
            )
        messages.success(request, "Movie created successfully!")
        return redirect("moviesreport")

    return render(request, "createmovie.html")

def movieview(request):
    return render(request, 'movieview.html')


@login_required
def usershistory(request):

    users = User.objects.all()

    search = request.GET.get("search")

    if search:
        users = users.filter(name__icontains=search)

    context = {

        "users": users,

        "total_users": users.count()

    }

    return render(
        request,
        "usershistory.html",
        context
    )





@login_required
def watch_history(request, user_id):
    user = get_object_or_404(User, id=user_id)

    histories = WatchHistory.objects.filter(
        user=user
    ).select_related("movie").order_by("-watched_at")

    context = {
        "user": user,
        "histories": histories
    }

    return render(
        request,
        "watchhistory.html",
        context
    )


def change_password(request):

    if not request.user.is_authenticated:
        return redirect("adminlogin")

    if request.method == "POST":

        current_password = request.POST.get("current_password")
        new_password = request.POST.get("new_password")
        confirm_password = request.POST.get("confirm_password")

        # Check current password
        if not request.user.check_password(current_password):

            messages.error(request, "Current password is incorrect.")

            return redirect("change_password")

        # Check new password and confirm password
        if new_password != confirm_password:

            messages.error(request, "New Password and Confirm Password do not match.")

            return redirect("change_password")

        # Prevent same password
        if current_password == new_password:

            messages.error(request, "New password must be different from the current password.")

            return redirect("change_password")

        # Update password
        request.user.set_password(new_password)
        request.user.save()

        messages.success(request, "Password changed successfully. Please login again.")

        return redirect("adminlogin")

    return render(request, "change_password.html")

def block_user(request, id):
    user = get_object_or_404(User, id=id)

    if user.is_blocked:

        user.is_blocked = False
        messages.success(request, "User has been unblocked.")

    else:

        user.is_blocked = True
        messages.success(request, "User has been blocked.")

    user.save()

    return redirect("usershistory")


def admin_logout(request):

    if request.method == "POST":

        logout(request)

        return redirect("adminlogin")

    return render(request, "admin_logout.html")


@login_required
def delete_movies(request, id):
    movie = get_object_or_404(Movies, id=id)

    if request.method == "POST":
        movie.delete()
        messages.success(request, "Movie deleted successfully.")
        return redirect("moviesreport")

    context = {
        "movie": movie
    }

    return render(request, "delete_movies.html", context)


@login_required
def movie_edit(request, id):
    
    movie = get_object_or_404(Movies, id=id)

    if request.method == "POST":

        movie.title = request.POST.get("title")
        movie.category = request.POST.get("category")
        movie.description = request.POST.get("description")

        if request.FILES.get("thumbnail"):
            movie.thumbnail = request.FILES["thumbnail"]

        if request.FILES.get("video_file"):
            movie.video_file = request.FILES["video_file"]

        movie.save()

        return redirect("moviesreport")

    return render(
        request,
        "movie_edit.html",
        {"movie": movie}
    )

@api_view(['POST'])
@permission_classes((AllowAny,))
def Signup(request):

    email = request.data.get("email")
    password = request.data.get("password")
    name = request.data.get("name")

    if not name or not email or not password:
        return Response({
            "message": "All fields are required"
        }, status=400)

    if User.objects.filter(email=email).exists():
        return Response({
            "message": "Email already exists"
        }, status=400)

    # Create User
    user = User.objects.create_user(
        email=email,
        password=password
    )

    user.name = name
    user.save()

    # Create User Profile
    UserProfile.objects.create(
        user=user,
        full_name=name,
        phone_no=""
    )

    return Response({
        "message": "User created successfully"
    }, status=201)

@api_view(['POST'])
@permission_classes((AllowAny,))
def login_api(request):

    email = request.data.get("email")
    password = request.data.get("password")

    user = authenticate(
        email=email,
        password=password
    )

    # Invalid email/password
    if user is None:

        return Response(
            {
                "message": "Invalid credentials"
            },
            status=status.HTTP_401_UNAUTHORIZED
        )

    # User is blocked
    if user.is_blocked:

        return Response(
            {
                "message": "Your account has been blocked."
            },
            status=status.HTTP_403_FORBIDDEN
        )

    # Login successful
    token, _ = Token.objects.get_or_create(user=user)

    return Response(
        {
            "message": "Login successful",
            "email": user.email,
            "name": user.name,
            "token": token.key
        }
    )



@api_view(['GET'])
@permission_classes((IsAuthenticated,))
def home_movies(request):

    # Latest 2 movies
    latest_movies = Movies.objects.order_by("-id")[:2]

    # All movies
    movies = Movies.objects.all().order_by("-id")

    latest_serializer = MovieSerializer(
        latest_movies,
        many=True
    )

    movie_serializer = MovieSerializer(
        movies,
        many=True
    )

    return Response({

        "success": True,

        "latest_movies": latest_serializer.data,

        "movies": movie_serializer.data

    })



@api_view(['GET'])
@permission_classes((IsAuthenticated,))
def movie_details(request, movie_id):

    try:

        movie = Movies.objects.get(id=movie_id)

        serializer = MovieSerializer(movie)

        return Response({
            "success": True,
            "message": "Movie fetched successfully",
            "movie": serializer.data
        })

    except Movies.DoesNotExist:

        return Response({
            "success": False,
            "message": "Movie not found"
        }, status=404)


# @api_view(['GET'])
# def watch_movie(request, movie_id):

#     try:
#         movie = Movies.objects.get(id=movie_id)

#         # Increase view count
#         movie.views += 1
#         movie.save()

#         return Response({
#             "success": True,
#             "movie_id": movie.id,
#             "title": movie.title,
#             "description": movie.description,
#             "video_url": movie.video_file.url,
#             "views": movie.views
#         })

#     except Movies.DoesNotExist:

#         return Response({
#             "success": False,
#             "message": "Movie not found"
#         }, status=404)



@api_view(['GET'])
@permission_classes((IsAuthenticated,))
def watch_movie(request, movie_id):

    try:
        movie = Movies.objects.get(id=movie_id)
        user = request.user
        already_watched = WatchHistory.objects.filter(
            user=user,
            movie=movie
        ).exists()
        if not already_watched:
            movie.views += 1
            movie.save()
            WatchHistory.objects.get_or_create(
                user=user,
                movie=movie
            )

        video_url = None

        if movie.video_file:
            video_url = movie.video_file.url

        return Response({
            "success": True,
            "title": movie.title,
            "description": movie.description,
            "video_url": video_url,
            "views": movie.views
        })

    except Movies.DoesNotExist:
        return Response({
            "success": False,
            "message": "Movie not found"
        }, status=404)
    


# @api_view(['GET'])
# @permission_classes((IsAuthenticated,))
# def watchhistory(request):

#     history = WatchHistory.objects.filter(
#         user=request.user
#     ).order_by("-watched_at")

#     serializer = WatchHistorySerializer(
#         history,
#         many=True,
#         context={"request": request}
#     )

#     return Response({
#         "success": True,
#         "history": serializer.data
#     })


@api_view(['GET'])
@permission_classes((IsAuthenticated,))
def watchhistory(request):

    print("Logged in user:", request.user)
    print("User ID:", request.user.id)

    history = WatchHistory.objects.filter(
        user=request.user
    ).order_by("-watched_at")

    print("History Count:", history.count())

    serializer = WatchHistorySerializer(
        history,
        many=True
    )

    return Response({
        "success": True,
        "history": serializer.data
    })

@api_view(['POST'])
@permission_classes((IsAuthenticated,))
def add_watchlist(request):

    movie_id = request.data.get("movie_id")

    try:

        movie = Movies.objects.get(id=movie_id)

        user = request.user

        if WatchList.objects.filter(user=user, movie=movie).exists():

            return Response({
                "success": False,
                "message": "Movie already in watchlist"
            }, status=400)

        WatchList.objects.create(
            user=user,
            movie=movie
        )

        return Response({
            "success": True,
            "message": "Movie added to watchlist"
        })

    except Movies.DoesNotExist:

        return Response({
            "success": False,
            "message": "Movie not found"
        }, status=404)
    


@api_view(['GET'])
@permission_classes((IsAuthenticated,))
def view_watchlist(request):

    watchlist = WatchList.objects.filter(
        user=request.user
    )

    serializer = WatchListSerializer(
        watchlist,
        many=True
    )

    return Response({
        "success": True,
        "watchlist": serializer.data
    })

@api_view(['DELETE'])
@permission_classes((IsAuthenticated,))
def remove_watchlist(request, watchlist_id):

    try:

        item = WatchList.objects.get(
            id=watchlist_id,
            user=request.user
        )

        item.delete()

        return Response({
            "success": True,
            "message": "Removed from watchlist"
        })

    except WatchList.DoesNotExist:

        return Response({
            "success": False,
            "message": "Item not found"
        }, status=404)
    


@api_view(['GET'])
@permission_classes((IsAuthenticated,))
def user_profile(request):

    try:

        user = request.user

        profile = UserProfile.objects.get(user=user)

        serializer = UserProfileSerializer(profile)

        movies_watched = WatchHistory.objects.filter(
            user=user
        ).count()

        favorites = WatchList.objects.filter(
            user=user
        ).count()

        return Response({
            "success": True,
            "profile": serializer.data,
            "movies_watched": movies_watched,
            "favorites": favorites
        })

    except UserProfile.DoesNotExist:

        return Response({
            "success": False,
            "message": "Profile not found"
        }, status=404)
    



@api_view(['PUT'])
@permission_classes((IsAuthenticated,))
def edit_profile(request):

    try:

        user = request.user

        profile = UserProfile.objects.get(user=user)

        profile.full_name = request.data.get(
            "full_name",
            profile.full_name
        )

        profile.phone_no = request.data.get(
            "phone_no",
            profile.phone_no
        )

        if "profile_image" in request.FILES:
            profile.profile_image = request.FILES["profile_image"]

        profile.save()

        return Response({
            "success": True,
            "message": "Profile updated successfully"
        })

    except UserProfile.DoesNotExist:

        return Response({
            "success": False,
            "message": "Profile not found"
        }, status=404)
    


@api_view(['POST'])
@permission_classes((IsAuthenticated,))
def changepassword(request):

    user = request.user

    old_password = request.data.get("old_password")
    new_password = request.data.get("new_password")

    if not old_password or not new_password:
        return Response({
            "success": False,
            "message": "All fields are required"
        }, status=400)

    if not user.check_password(old_password):
        return Response({
            "success": False,
            "message": "Old password is incorrect"
        }, status=400)

    user.set_password(new_password)
    user.save()

    return Response({
        "success": True,
        "message": "Password changed successfully"
    })



@api_view(['POST'])
@permission_classes((IsAuthenticated,))
def logout(request):

    request.user.auth_token.delete()

    return Response({
        "success": True,
        "message": "Logged out successfully"
    })