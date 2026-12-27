# Предварительная модель данных

Модель будет уточняться перед миграцией первой рабочей версии.

| Сущность | Назначение | Основные поля |
|---|---|---|
| users | Пользователи | id UUID, email, password_hash, locale |
| households | Семейные пространства | id UUID, name, base_currency |
| household_members | Членство и права | household_id, user_id, role |
| accounts | Счета | id, household_id, name, type, currency_code |
| categories | Категории | id, household_id, parent_id, name, kind |
| transactions | Операции | id, account_id, category_id, kind, amount, currency_code, occurred_on |
| transfers | Переводы | source_account_id, target_account_id, amount |
| budgets | Бюджеты | household_id, period_month, category_id, planned_amount |
| savings_goals | Цели накоплений | name, target_amount, currency_code, due_date |
| attachments | Документы | storage_key, mime_type, checksum, uploaded_by |
| imports | Сеансы импорта | source, status, checksum, created_by |
| audit_events | Журнал изменений | actor_id, entity_type, entity_id, action, created_at |

## Правила
- Перевод между собственными счетами — не доход и не расход.
- Сумма операции положительная; направление задаётся полем kind.
- Валюта каждой операции хранится явно.
- Для валютных переводов фиксируются обе суммы, обе валюты и применённый курс.
- Удаление проведённой операции заменяется сторнированием/корректировкой и записью в аудите.
- Несколько семейных пространств должны быть изолированы друг от друга.
