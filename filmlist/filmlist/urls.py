"""
URL configuration for filmlist project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/4.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from adminapp import views
from django.conf import settings
from django.conf.urls.static import static


urlpatterns = [
    path('admin/', admin.site.urls),
    path('', views.Adminlogin, name='adminlogin'),
    path('home/', views.home, name='home'),
    path('history/', views.history, name='history'),
    path('moviesreport/', views.moviesreport, name='moviesreport'),
    path('createmovie/', views.createmovie, name='createmovie'),
    path('movieview/', views.movieview, name='movieview'),
   path(
    "watch_history/<int:user_id>/",
    views.watch_history,
    name="watch_history"
),
    path(
    "block_user/<int:id>/",
    views.block_user,
    name="block_user"
),
    path(
    "admin_logout/",
    views.admin_logout,
    name="admin_logout"
),
    path(
    "movie_player/<int:id>/",
    views.movie_player,
    name="movie_player"
),
    path('change_password/', views.change_password, name='change_password'),
    path('movie_edit/<int:id>/',views.movie_edit,name='movie_edit'),
    path('delete_movies/<int:id>/', views.delete_movies, name='delete_movies'),
    path(
    "usershistory/",
    views.usershistory,
    name="usershistory"
),

    path('api/signup/', views.Signup, name='signup'),
    path('api/login/',views.login_api,name='login_api'),
    path('api/home/movies/',views.home_movies,name='home_movies'),
    path('api/movie/<int:movie_id>/',views.movie_details,name='movie_details'),
    path('api/watch_movie/<int:movie_id>/',views.watch_movie,name='watch_movie'),
    path('api/watchhistory/',views.watchhistory,name='watchhistory'),
    path('api/watchlist/add/', views.add_watchlist),
    path('api/watchlist/', views.view_watchlist),
    path('api/watchlist/remove/<int:watchlist_id>/', views.remove_watchlist),
    path('api/profile/', views.user_profile, name='user_profile'),
    path('api/profile/edit/',views.edit_profile,name='edit_profile'),
    path('api/changepassword/',views.changepassword,name='changepassword'),
    path('api/logout/',views.logout,name='logout'),
]

urlpatterns += static(settings.MEDIA_URL, document_root = settings.MEDIA_ROOT)

