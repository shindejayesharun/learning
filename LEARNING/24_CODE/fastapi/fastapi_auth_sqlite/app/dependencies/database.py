"""Database session dependency injection helpers."""

from typing import Annotated

from fastapi import Depends
from sqlmodel import Session

from app.core.database import get_session

# Type alias for cleaner route handler signatures
SessionDep = Annotated[Session, Depends(get_session)]
