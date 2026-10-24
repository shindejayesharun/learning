"""User management routes: listing, profile updates, role elevation, and deletion."""

from datetime import UTC, datetime

from fastapi import APIRouter, HTTPException, Query, status
from sqlmodel import select

from app.dependencies.auth import AdminUser, CurrentUser, ModeratorUser
from app.dependencies.database import SessionDep
from app.models.enums import UserRole
from app.models.user import User, UserRead, UserRoleUpdate, UserUpdate

router = APIRouter(prefix="/users", tags=["Users Management"])


@router.get(
    "/",
    response_model=list[UserRead],
    summary="List all users",
    description="Retrieve paginated list of users. Accessible to Moderators and Admins.",
)
def list_users(
    _: ModeratorUser,
    session: SessionDep,
    offset: int = Query(default=0, ge=0),
    limit: int = Query(default=20, ge=1, le=100),
    role: UserRole | None = None,
) -> list[User]:
    """List users with pagination and optional role filtering."""
    query = select(User)
    if role:
        query = query.where(User.role == role)
    query = query.offset(offset).limit(limit)
    return list(session.exec(query).all())


@router.get(
    "/{user_id}",
    response_model=UserRead,
    summary="Get user by ID",
    description="Retrieve details of a user. Users can access their own profile; Moderators/Admins can access any profile.",
)
def get_user_by_id(
    user_id: int,
    current_user: CurrentUser,
    session: SessionDep,
) -> User:
    """Get single user by id."""
    user = session.get(User, user_id)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found",
        )

    # Permission check: Self or Moderator/Admin
    is_owner = current_user.id == user.id
    is_privileged = current_user.is_superuser or current_user.role in [
        UserRole.ADMIN,
        UserRole.MODERATOR,
    ]
    if not (is_owner or is_privileged):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to access this user profile",
        )

    return user


@router.patch(
    "/{user_id}",
    response_model=UserRead,
    summary="Update user profile",
    description="Update profile details. Users can update their own profile; Admins can update any profile.",
)
def update_user(
    user_id: int,
    user_in: UserUpdate,
    current_user: CurrentUser,
    session: SessionDep,
) -> User:
    """Update profile information."""
    user = session.get(User, user_id)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found",
        )

    is_owner = current_user.id == user.id
    is_admin = current_user.is_superuser or current_user.role == UserRole.ADMIN
    if not (is_owner or is_admin):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this user",
        )

    # If updating email, check for uniqueness
    if user_in.email is not None and user_in.email != user.email:
        conflict = session.exec(select(User).where(User.email == user_in.email)).first()
        if conflict:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already in use",
            )
        user.email = user_in.email

    # If updating username, check for uniqueness
    if user_in.username is not None and user_in.username != user.username:
        conflict = session.exec(
            select(User).where(User.username == user_in.username)
        ).first()
        if conflict:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Username already taken",
            )
        user.username = user_in.username

    if user_in.full_name is not None:
        user.full_name = user_in.full_name

    user.updated_at = datetime.now(UTC)
    session.add(user)
    session.commit()
    session.refresh(user)
    return user


@router.patch(
    "/{user_id}/role",
    response_model=UserRead,
    summary="Change user role or status (Admin only)",
    description="Elevate role, toggle active status, or set superuser status. Admins cannot demote or deactivate themselves.",
)
def update_user_role(
    user_id: int,
    role_in: UserRoleUpdate,
    admin: AdminUser,
    session: SessionDep,
) -> User:
    """Update user role and active state (Admin only)."""
    user = session.get(User, user_id)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found",
        )

    # Safeguard against locking out self
    if admin.id == user.id:
        if role_in.is_active is False:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Cannot deactivate your own administrator account.",
            )
        if role_in.role and role_in.role != UserRole.ADMIN:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Cannot remove admin role from your own account.",
            )

    if role_in.role is not None:
        user.role = role_in.role
    if role_in.is_active is not None:
        user.is_active = role_in.is_active
    if role_in.is_superuser is not None:
        user.is_superuser = role_in.is_superuser

    user.updated_at = datetime.now(UTC)
    session.add(user)
    session.commit()
    session.refresh(user)
    return user


@router.delete(
    "/{user_id}",
    summary="Delete a user (Admin only)",
    description="Permanently delete a user account. Admins cannot delete their own account.",
)
def delete_user(
    user_id: int,
    admin: AdminUser,
    session: SessionDep,
) -> dict[str, str]:
    """Delete user by id (Admin only)."""
    user = session.get(User, user_id)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found",
        )

    if admin.id == user.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot delete your own administrator account.",
        )

    session.delete(user)
    session.commit()
    return {"message": f"User '{user.username}' deleted successfully."}
