from rest_framework import serializers
from .models import Movies, WatchList, WatchHistory, UserProfile

class MovieSerializer(serializers.ModelSerializer):

    class Meta:
        model = Movies
        fields = "__all__"


class WatchListSerializer(serializers.ModelSerializer):

    movie_title = serializers.CharField(
        source="movie.title",
        read_only=True
    )

    category = serializers.CharField(
        source="movie.category",
        read_only=True
    )

    thumbnail = serializers.FileField(
        source="movie.thumbnail",
        read_only=True
    )

    views = serializers.IntegerField(
        source="movie.views",
        read_only=True
    )

    class Meta:
        model = WatchList
        fields = [
            "id",
            "movie",
            "movie_title",
            "category",
            "thumbnail",
            "views"
        ]


class WatchHistorySerializer(serializers.ModelSerializer):

    movie_title = serializers.CharField(
        source="movie.title",
        read_only=True
    )

    thumbnail = serializers.ImageField(
        source="movie.thumbnail",
        read_only=True
    )

    category = serializers.CharField(
        source="movie.category",
        read_only=True
    )

    views = serializers.IntegerField(
        source="movie.views",
        read_only=True
    )

    class Meta:
        model = WatchHistory
        fields = [
            "id",
            "movie",
            "movie_title",
            "thumbnail",
            "category",
            "views",
            "watched_at",
        ]

class UserProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = UserProfile
        fields = "__all__"



