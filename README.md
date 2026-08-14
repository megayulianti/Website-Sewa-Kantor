# 🏢 Rental Office — Office Booking System


> A web-based office rental and booking system built with **Laravel, React.js, TypeScript, MySQL, and FilamentPHP**.

Rental Office adalah aplikasi berbasis web yang saya buat untuk membantu pengguna mencari dan melakukan **booking kantor secara online**.

Project ini tidak hanya berfokus pada tampilan website, tetapi juga pada bagaimana proses **pencarian kantor, booking, transaksi, dan pengelolaan data** dapat berjalan dalam satu sistem yang lebih terstruktur.

---

## 📌 About The Project

Pada proses penyewaan kantor secara manual, pengguna biasanya harus mencari informasi kantor terlebih dahulu, menghubungi pihak pengelola, kemudian melakukan proses booking secara terpisah.

Melalui sistem ini, proses tersebut dibuat lebih sederhana.

Pengguna dapat:

* Melihat daftar kantor yang tersedia
* Mencari kantor sesuai kebutuhan
* Melihat informasi kantor
* Melakukan booking secara online
* Melakukan pembayaran dengan metode yang tersedia

Sementara itu, admin dapat mengelola data melalui dashboard CMS sehingga data kantor dan transaksi dapat dipantau dengan lebih mudah.

---

## 🎯 Project Goals

Tujuan utama dari project ini adalah membuat sistem booking kantor yang:

* Mudah digunakan oleh pengguna
* Mempermudah proses pencarian kantor
* Mengurangi proses pencatatan secara manual
* Membantu admin mengelola data kantor
* Membantu admin mengelola transaksi booking
* Memiliki dashboard administrasi yang lebih terstruktur
* Memisahkan proses frontend dan backend agar lebih mudah dikembangkan

---

## ✨ Main Features

### 👤 Customer

Customer dapat menggunakan website untuk mencari dan melakukan booking kantor.

Fitur utama:

* 🔎 Search office
* 🏢 View office information
* 📋 View office details
* 📅 Office booking
* 💳 Manual payment
* 📑 View booking information

---

### 👨‍💼 Admin

Admin memiliki akses untuk mengelola data yang digunakan dalam sistem.

Fitur admin:

* Manage office data
* Manage city data
* Manage booking transactions
* View transaction information
* Monitor booking data
* Manage data through CMS dashboard

---

### 🔐 Super Admin / CMS

Untuk kebutuhan administrasi, project ini menggunakan **FilamentPHP** sebagai CMS.

Dengan pendekatan ini, proses pembuatan dashboard dapat dilakukan lebih cepat tanpa harus membuat seluruh halaman administrasi dari awal.

CMS digunakan untuk membantu:

* Data management
* Transaction management
* Administrative operations
* Dashboard management

---

# 🛠️ Tech Stack

| Technology  | Usage                          |
| ----------- | ------------------------------ |
| PHP         | Backend programming            |
| Laravel     | Backend framework              |
| React.js    | Frontend development           |
| TypeScript  | Type-safe frontend development |
| MySQL       | Database                       |
| FilamentPHP | Admin CMS                      |
| Figma       | UI/UX design                   |

---

# 🏗️ Architecture

Project ini menggunakan pendekatan yang memisahkan bagian frontend dan backend.

```text
                    ┌─────────────────────┐
                    │       Customer      │
                    │      Web Browser    │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │      React.js       │
                    │    + TypeScript     │
                    └──────────┬──────────┘
                               │
                               │ API / Request
                               ▼
                    ┌─────────────────────┐
                    │       Laravel       │
                    │      Backend        │
                    └──────────┬──────────┘
                               │
                    ┌──────────┴──────────┐
                    ▼                     ▼
             ┌─────────────┐       ┌─────────────┐
             │    MySQL    │       │ FilamentPHP │
             │  Database   │       │     CMS     │
             └─────────────┘       └──────┬──────┘
                                          │
                                          ▼
                                    ┌─────────────┐
                                    │    Admin    │
                                    └─────────────┘
```

---

# 🔄 Booking Flow

Secara sederhana, alur pengguna pada sistem adalah:

```text
User
 │
 ▼
Open Website
 │
 ▼
Search Office
 │
 ▼
View Office Details
 │
 ▼
Select Office
 │
 ▼
Booking
 │
 ▼
Payment
 │
 ▼
Booking Data
```

Sedangkan dari sisi admin:

```text
Admin Login
     │
     ▼
Dashboard
     │
     ├── Manage Office
     │
     ├── Manage City
     │
     └── Manage Transactions
                │
                ▼
          Booking Monitoring
```

---

# 🗄️ Database

Database menggunakan **MySQL** untuk menyimpan data yang berkaitan dengan sistem.

Data yang dikelola antara lain:

* Office
* City
* Customer
* Booking
* Transaction
* Payment

> Struktur tabel dapat dikembangkan lebih lanjut sesuai kebutuhan bisnis dan implementasi repository.

---

# 💻 Installation

## 1. Clone Repository

```bash
git clone https://github.com/USERNAME/REPOSITORY.git
```

Masuk ke folder project:

```bash
cd rental-office
```

---

## 2. Install Laravel Dependencies

```bash
composer install
```

---

## 3. Install Frontend Dependencies

```bash
npm install
```

---

## 4. Environment Configuration

Copy file environment:

```bash
cp .env.example .env
```

Kemudian generate application key:

```bash
php artisan key:generate
```

---

## 5. Configure Database

Buka file `.env` dan sesuaikan konfigurasi database:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=rental_office
DB_USERNAME=root
DB_PASSWORD=
```

Buat database dengan nama:

```text
rental_office
```

Kemudian jalankan migration:

```bash
php artisan migrate
```

Jika project menggunakan seeder:

```bash
php artisan db:seed
```

---

## 6. Run Frontend

```bash
npm run dev
```

---

## 7. Run Laravel Server

Pada terminal lain:

```bash
php artisan serve
```

Kemudian buka:

```text
http://127.0.0.1:8000
```

---

# 📸 Screenshots

## Customer — Office Listing

> Tambahkan screenshot halaman daftar kantor di bagian ini.

```text
[ Screenshot Office Listing ]
```

## Customer — Office Detail

> Tambahkan screenshot halaman detail kantor.

```text
[ Screenshot Office Detail ]
```

## Booking

> Tambahkan screenshot proses booking.

```text
[ Screenshot Booking ]
```

## Admin Dashboard

> Tambahkan screenshot dashboard FilamentPHP.

```text
[ Screenshot Admin Dashboard ]
```

---

# 🎥 Demo

Video demo project:

https://www.youtube.com/watch?v=gWlKR3t7fiw

---

# 📂 Project Structure

Secara umum, struktur project Laravel:

```text
rental-office/
│
├── app/
│   ├── Http/
│   ├── Models/
│   └── ...
│
├── database/
│   ├── migrations/
│   └── seeders/
│
├── resources/
│   ├── views/
│   └── ...
│
├── routes/
│   ├── web.php
│   └── api.php
│
├── public/
│
├── config/
│
├── storage/
│
├── tests/
│
├── .env.example
├── composer.json
├── package.json
└── README.md
```

---

# 🔍 What I Worked On

Dalam project ini, saya tidak hanya membuat halaman tampilan.

Beberapa bagian yang saya kerjakan meliputi:

* Merancang alur sistem booking
* Mengembangkan backend menggunakan Laravel
* Mengembangkan frontend menggunakan React.js dan TypeScript
* Mengelola database menggunakan MySQL
* Membuat proses pengelolaan data kantor
* Membuat proses booking
* Mengelola transaksi
* Membuat dashboard CMS
* Menggunakan FilamentPHP untuk kebutuhan administrasi
* Menghubungkan frontend dengan backend
* Melakukan testing dan debugging selama proses pengembangan

---

# 💡 Challenges & Solutions

### 1. Mengelola Banyak Data

Sistem rental membutuhkan data kantor, kota, customer, booking, dan transaksi yang saling berhubungan.

**Solution:**

Saya menggunakan database relasional MySQL dan menyusun relasi data agar proses pengelolaan data lebih terstruktur.

---

### 2. Membuat Proses Booking Lebih Sederhana

Booking harus mudah dipahami oleh pengguna dan tidak terlalu banyak langkah.

**Solution:**

Alur dibuat sederhana:

```text
Search
   ↓
Office Detail
   ↓
Booking
   ↓
Payment
```

Dengan alur tersebut, pengguna dapat memahami proses booking tanpa harus berpindah terlalu banyak halaman.

---

### 3. Pengelolaan Data Admin

Admin membutuhkan cara yang praktis untuk mengelola data tanpa harus berinteraksi langsung dengan database.

**Solution:**

Saya menggunakan **FilamentPHP** sebagai CMS sehingga admin dapat melakukan pengelolaan data melalui dashboard.

---

# 🚀 Future Improvements

Project ini masih dapat dikembangkan lebih lanjut.

Beberapa fitur yang dapat ditambahkan:

* [ ] Online payment gateway
* [ ] Email notification
* [ ] WhatsApp notification
* [ ] Booking calendar
* [ ] Real-time availability
* [ ] User authentication
* [ ] Customer booking history
* [ ] Review & rating office
* [ ] Advanced office filtering
* [ ] Reporting & analytics
* [ ] REST API documentation
* [ ] Automated testing
* [ ] Docker deployment
* [ ] Production deployment

---

# 📊 Why This Project?

Saya memilih project Rental Office sebagai salah satu project Laravel terbaik karena project ini menggabungkan beberapa bagian yang cukup penting dalam pengembangan aplikasi web:

```text
Frontend
   +
Backend
   +
Database
   +
Booking System
   +
Transaction
   +
Admin CMS
```

Bagi saya, project ini menjadi pengalaman yang cukup baik untuk memahami bagaimana sebuah aplikasi tidak hanya dibuat agar "bisa berjalan", tetapi juga bagaimana setiap bagian sistem dapat saling terhubung dan mudah dikelola.

---

# 📌 Project Information

**Project:** Rental Office
**Type:** Office Rental & Booking System
**Role:** Web Developer
**Development Period:** January – February 2026

**Backend:** Laravel / PHP
**Frontend:** React.js / TypeScript
**Database:** MySQL
**CMS:** FilamentPHP
**Design:** Figma

---

# 👩‍💻 Developer

**Mega Yulianti**

Web Developer / IT Developer

📧 Email: [megayuliantimegayulianti@gmail.com](mailto:megayuliantimegayulianti@gmail.com)
🔗 LinkedIn: https://www.linkedin.com/in/mega-yulianti-56788825b


---

## ⭐ If You Find This Project Interesting

Thank you for taking the time to explore this project.

I'm interested in building web applications that solve real business problems and I'm always open to learning new technologies and improving the systems I build.

If you have any questions about this project, feel free to reach out.
