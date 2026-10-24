"""Protected route examples demonstrating Role-Based Access Control tiers."""

from fastapi import APIRouter

from app.dependencies.auth import AdminUser, CurrentUser, ModeratorUser

router = APIRouter(prefix="/protected", tags=["RBAC Protected Examples"])


@router.get(
    "/public",
    summary="Public endpoint",
    description="No authentication required. Accessible to all visitors.",
)
def public_endpoint() -> dict[str, str]:
    """Public route accessible by anyone without credentials."""
    return {
        "access": "granted",
        "audience": "everyone",
        "message": "This is a public endpoint. No authentication required.",
    }


@router.get(
    "/user",
    summary="User-level protected endpoint",
    description="Requires an active authenticated user with any role ('user', 'moderator', 'admin').",
)
def user_level_endpoint(current_user: CurrentUser) -> dict[str, str]:
    """Protected route accessible by all authenticated active users."""
    return {
        "access": "granted",
        "authenticated_as": current_user.username,
        "role": current_user.role.value,
        "message": f"Welcome {current_user.full_name or current_user.username}! You are authenticated.",
    }


@router.get(
    "/moderator",
    summary="Moderator-level protected endpoint",
    description="Requires an active user with role 'moderator' or 'admin'.",
)
def moderator_level_endpoint(moderator: ModeratorUser) -> dict[str, str]:
    """Protected route accessible only to Moderators and Admins."""
    return {
        "access": "granted",
        "authenticated_as": moderator.username,
        "role": moderator.role.value,
        "message": "Access granted: You have Moderator/Admin privileges.",
    }


@router.get(
    "/admin",
    summary="Admin-only protected endpoint",
    description="Strictly restricted to users with role 'admin' or superusers.",
)
def admin_level_endpoint(admin: AdminUser) -> dict[str, str]:
    """Protected route accessible exclusively to Administrators."""
    return {
        "access": "granted",
        "authenticated_as": admin.username,
        "role": admin.role.value,
        "message": "Access granted: You have full Administrator access.",
    }
