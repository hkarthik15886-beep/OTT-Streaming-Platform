
from django.contrib.auth.models import AbstractBaseUser, BaseUserManager 
from django.db import models 
from django.conf import settings


class UserManager(BaseUserManager): 
    def create_user(self, email, password=None): 
        if not email: 
            raise ValueError("Users must have an email address") 
        email = self.normalize_email(email) 
        user = self.model(email=email) 
        user.set_password(password) 
        user.save(using=self._db) 
        return user 
 

    def create_superuser(self, email, password): 
        user = self.create_user(email, password) 
        user.is_admin = True 
        User.is_superuser = True 
        user.save(using=self._db) 
        return user 
 
class User(AbstractBaseUser): 
    email = models.EmailField(unique=True) 
    name = models.CharField(max_length =255) 
    is_active = models.BooleanField(default=True) 
    is_admin = models.BooleanField(default=False) 
    is_blocked = models.BooleanField(default=False)
    objects = UserManager() 
 
    USERNAME_FIELD = 'email'

class Movies(models.Model):
    title = models.CharField(max_length=100)
    description = models.TextField()
    category = models.CharField(max_length=50)
    thumbnail = models.FileField(upload_to='photos/')
    video_file = models.FileField(upload_to='videos/')
    views = models.IntegerField(default=0)

    def __str__(self):
        return self.title


class WatchHistory(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.CASCADE)
    movie = models.ForeignKey('Movies',on_delete=models.CASCADE)
    watched_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.name} - {self.movie.title}"


class UserProfile(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL,on_delete=models.CASCADE)
    full_name = models.CharField(max_length=100)
    profile_image = models.FileField(upload_to='profiles/',blank=True,null=True)
    phone_no = models.CharField(max_length=15,blank=True)
    joined_date = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.full_name


class WatchList(models.Model):

    user = models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.CASCADE)
    movie = models.ForeignKey('Movies',on_delete=models.CASCADE)