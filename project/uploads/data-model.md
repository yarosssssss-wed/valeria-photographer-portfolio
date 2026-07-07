# data-model.md — Модель данных

Входной артефакт для Claude Code. SQLite + Prisma. Один администратор. Витрина только на чтение; записи в БД идут исключительно из админки.

---

## 1. Принципы

- Минимально достаточная модель, без задела «на вырост». Ниш ровно три (портреты, свадьбы, путешествия) — заводятся как записи `Category`, но их набор фиксирован (seed).
- Портфолио — **плоские галереи**: изображения принадлежат категории напрямую. Группировка в альбомы/проекты (напр. отдельная свадьба как серия) — задокументированное будущее расширение (см. §6), в v1 не реализуется.
- `SiteSettings` — синглтон (одна строка): hero, блок «о себе», контакты, соцсети, `bookingUrl`, SEO-дефолты.
- Особенности SQLite/Prisma: нет полноценных enum и скалярных массивов. `slug` категории валидируется на уровне приложения; списки (`features`) хранятся как JSON-строка или строки через перевод строки.

## 2. Сущности

### SiteSettings (синглтон)
| Поле | Тип | Назначение |
|---|---|---|
| id | Int (=1) | всегда одна строка (контроль в приложении) |
| displayName | String | имя/бренд в шапке |
| heroHeadline | String | цепкая надпись на первом экране |
| heroSubtext | String? | подзаголовок hero |
| heroImageId | Int? | «лучшее» фото на hero |
| aboutTitle | String? | заголовок блока «о себе» |
| aboutText | String | текст «о себе» |
| yearsExperience | Int? | сколько лет снимает |
| visionText | String? | видение автора |
| email | String | контактный email |
| phone | String? | телефон |
| city | String? | город |
| instagramUrl / telegramUrl / whatsappUrl / vkUrl | String? | соцсети/мессенджеры |
| bookingUrl | String? | задел под Dikidi; пусто → CTA ведёт на контакты |
| seoTitle | String? | SEO-дефолт |
| seoDescription | String? | SEO-дефолт |
| updatedAt | DateTime | авто |

### Category (ниша)
| Поле | Тип | Назначение |
|---|---|---|
| id | Int | PK |
| slug | String unique | `portraits` \| `weddings` \| `travel` |
| title | String | «Портреты» / «Свадьбы» / «Путешествия» |
| description | String? | короткое описание для карточки/шапки галереи |
| coverImageId | Int? | обложка ниши (для главной и заголовка галереи) |
| order | Int | порядок вывода |
| showOnHome | Boolean | показывать карточку на главной |

### Image
| Поле | Тип | Назначение |
|---|---|---|
| id | Int | PK |
| categoryId | Int? | к какой нише относится |
| storageKey | String | путь/ключ файла в хранилище |
| url | String | публичный URL (или строится из ключа) |
| alt | String | alt-текст (SEO/доступность) |
| caption | String? | подпись в лайтбоксе |
| width | Int | для стабильного лейаута |
| height | Int | для стабильного лейаута |
| order | Int | порядок в галерее |
| createdAt | DateTime | авто |

### ServicePackage (услуга/пакет)
| Поле | Тип | Назначение |
|---|---|---|
| id | Int | PK |
| categoryId | Int? | привязка к нише (необязательна) |
| title | String | название пакета |
| description | String? | описание |
| priceFrom | Int? | «от N ₽»; null → «по запросу» |
| priceNote | String? | напр. «за час», «пакет на день» |
| features | String? | что входит (JSON-массив или строки через \n) |
| order | Int | порядок |
| published | Boolean | публикация/скрытие |

### AdminUser (единственный)
| Поле | Тип | Назначение |
|---|---|---|
| id | Int | PK |
| email | String unique | логин |
| passwordHash | String | хеш (bcrypt/argon2) |
| createdAt | DateTime | авто |

## 3. Связи

- `SiteSettings.heroImage` → `Image` (1:1, опционально).
- `Category.coverImage` → `Image` (1:1, опционально).
- `Category` 1—∞ `Image` (галерея ниши).
- `Category` 1—∞ `ServicePackage` (опционально).

## 4. Начальные данные (seed)

- `SiteSettings`: одна строка с плейсхолдерами (заполняется через админку).
- `Category`: три записи — `portraits`, `weddings`, `travel` (order 1/2/3, `showOnHome=true`).
- `AdminUser`: один админ (email + хеш пароля из переменных окружения при первом запуске).

## 5. Черновая Prisma-схема

> Черновик для старта; Claude Code уточняет имена обратных связей и ограничения при генерации.

```prisma
datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model SiteSettings {
  id              Int      @id @default(1) // синглтон: всегда одна строка
  displayName     String
  heroHeadline    String
  heroSubtext     String?
  heroImageId     Int?
  heroImage       Image?   @relation("HeroImage", fields: [heroImageId], references: [id])
  aboutTitle      String?
  aboutText       String
  yearsExperience Int?
  visionText      String?
  email           String
  phone           String?
  city            String?
  instagramUrl    String?
  telegramUrl     String?
  whatsappUrl     String?
  vkUrl           String?
  bookingUrl      String?
  seoTitle        String?
  seoDescription  String?
  updatedAt       DateTime @updatedAt
}

model Category {
  id           Int      @id @default(autoincrement())
  slug         String   @unique
  title        String
  description  String?
  coverImageId Int?
  coverImage   Image?   @relation("CategoryCover", fields: [coverImageId], references: [id])
  order        Int      @default(0)
  showOnHome   Boolean  @default(true)
  images       Image[]  @relation("CategoryImages")
  packages     ServicePackage[]
}

model Image {
  id         Int       @id @default(autoincrement())
  categoryId Int?
  category   Category? @relation("CategoryImages", fields: [categoryId], references: [id])
  storageKey String
  url        String
  alt        String
  caption    String?
  width      Int
  height     Int
  order      Int       @default(0)
  createdAt  DateTime  @default(now())

  heroFor    SiteSettings[] @relation("HeroImage")
  coverFor   Category[]     @relation("CategoryCover")
}

model ServicePackage {
  id          Int       @id @default(autoincrement())
  categoryId  Int?
  category    Category? @relation(fields: [categoryId], references: [id])
  title       String
  description String?
  priceFrom   Int?
  priceNote   String?
  features    String?   // JSON-массив или строки через \n
  order       Int       @default(0)
  published   Boolean   @default(true)
}

model AdminUser {
  id           Int      @id @default(autoincrement())
  email        String   @unique
  passwordHash String
  createdAt    DateTime @default(now())
}
```

## 6. Будущие расширения (не в v1)

- **Album/Project**: группировка изображений в серии внутри ниши (напр. отдельная свадьба) с обложкой и страницей-детально. Ввести `Album`, у `Image` добавить `albumId`.
- **Booking**: если позже понадобится собственная запись вместо Dikidi — сущность `BookingRequest`, но тогда вернутся форма, уведомления и обязательства по 152-ФЗ (сейчас сознательно избегаем).
- **SEO per-image / per-gallery**, отзывы, журнал — по мере надобности.
