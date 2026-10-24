"""Enumerations for user roles and permissions."""

from enum import Enum


class UserRole(str, Enum):
    """User authorization roles."""

    USER = "user"
    MODERATOR = "moderator"
    ADMIN = "admin"
