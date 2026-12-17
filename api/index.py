# Entrada da Vercel: expõe o app Flask do backend como função serverless em /api
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "backend"))

from app import app  # noqa: E402,F401
