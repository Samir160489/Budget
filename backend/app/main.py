from fastapi import FastAPI

app = FastAPI(
    title="Семейный бюджет — API",
    description="API приложения для совместного ведения семейного бюджета.",
    version="0.1.0",
)


@app.get("/health", tags=["Служебное"])
def health() -> dict[str, str]:
    return {"status": "ok", "service": "family-budget-api"}
