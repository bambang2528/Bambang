-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 04 Nov 2025 pada 10.52
-- Versi server: 10.4.32-MariaDB
-- Versi PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `vendor`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `criteria`
--

CREATE TABLE `criteria` (
  `id` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `type` enum('benefit','cost') DEFAULT NULL,
  `weight` decimal(5,2) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `criteria`
--

INSERT INTO `criteria` (`id`, `name`, `type`, `weight`, `created_at`) VALUES
(10, 'Kriteria Vendor', 'benefit', 0.10, '2025-11-03 15:36:15'),
(11, 'Pengalaman & Track Record', 'benefit', 0.15, '2025-11-03 15:36:15'),
(12, 'Jumlah Tim', 'benefit', 0.10, '2025-11-03 15:36:15'),
(13, 'Layanan Purna Jual & Dukungan', 'benefit', 0.10, '2025-11-03 15:36:15'),
(14, 'Ketersediaan Stok dan Logistik', 'benefit', 0.10, '2025-11-03 15:36:15'),
(15, 'Kepatuhan Spesifikasi Produk', 'benefit', 0.15, '2025-11-03 15:36:15'),
(16, 'Harga Penawaran', 'cost', 0.15, '2025-11-03 15:36:15'),
(17, 'Biaya Tambahan/Operasional', 'cost', 0.10, '2025-11-03 15:36:15'),
(18, 'Risiko Finansial (Sisi Pembeli)', 'cost', 0.05, '2025-11-03 15:36:15');

-- --------------------------------------------------------

--
-- Struktur dari tabel `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `nama` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `username` varchar(50) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `users`
--

INSERT INTO `users` (`id`, `nama`, `email`, `username`, `password`, `created_at`) VALUES
(1, 'Admin', 'admin@gmail.com', 'admin', '$2b$12$dpWw13s8iE7OUSLFlyQBNOnfwOUMKv0AjbOGv9mKu8ShoIdNryEQ.', '2025-11-03 09:44:35');

-- --------------------------------------------------------

--
-- Struktur dari tabel `vendor`
--

CREATE TABLE `vendor` (
  `id` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `kontak` int(20) NOT NULL,
  `alamat` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `vendor`
--

INSERT INTO `vendor` (`id`, `name`, `kontak`, `alamat`, `created_at`) VALUES
(1, 'PT. Nusantara Teknika', 2147483647, 'Jl. Merdeka No.10, Jakarta', '2025-11-03 15:17:08'),
(2, 'CV. Mandiri Abadi', 2147483647, 'Jl. Gatot Subroto No.21, Bandung', '2025-11-03 15:17:08'),
(3, 'PT. Solusi Prima', 2147483647, 'Jl. Sudirman No.8, Surabaya', '2025-11-03 15:17:08'),
(6, 'Test', 2147483647, 'asdwasdwa', '2025-11-03 16:31:27');

-- --------------------------------------------------------

--
-- Struktur dari tabel `vendor_kriteria`
--

CREATE TABLE `vendor_kriteria` (
  `id` int(11) NOT NULL,
  `id_vendor` int(11) NOT NULL,
  `id_kriteria` int(11) NOT NULL,
  `nilai` decimal(10,2) DEFAULT 0.00,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `vendor_kriteria`
--

INSERT INTO `vendor_kriteria` (`id`, `id_vendor`, `id_kriteria`, `nilai`, `created_at`) VALUES
(1, 1, 10, 50.00, '2025-11-03 15:59:53'),
(2, 1, 11, 10.00, '2025-11-03 15:59:57'),
(3, 1, 12, 10.00, '2025-11-03 15:59:59'),
(4, 1, 13, 10.00, '2025-11-03 15:59:59'),
(5, 1, 14, 10.00, '2025-11-03 16:00:00'),
(6, 1, 15, 10.00, '2025-11-03 16:00:00'),
(7, 1, 16, 10.00, '2025-11-03 16:00:01'),
(8, 1, 17, 10.00, '2025-11-03 16:00:01'),
(9, 1, 18, 10.00, '2025-11-03 16:00:02'),
(10, 2, 10, 10.00, '2025-11-03 16:21:25'),
(11, 2, 11, 30.00, '2025-11-03 16:21:28'),
(12, 2, 12, 10.00, '2025-11-03 16:21:30'),
(13, 2, 13, 50.00, '2025-11-03 16:21:31'),
(14, 2, 14, 32.00, '2025-11-03 16:21:32'),
(15, 2, 15, 10.00, '2025-11-03 16:21:34'),
(16, 2, 16, 50.00, '2025-11-03 16:21:35'),
(17, 2, 17, 10.00, '2025-11-03 16:21:37'),
(18, 2, 18, 50.00, '2025-11-03 16:21:38');

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `criteria`
--
ALTER TABLE `criteria`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- Indeks untuk tabel `vendor`
--
ALTER TABLE `vendor`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `vendor_kriteria`
--
ALTER TABLE `vendor_kriteria`
  ADD PRIMARY KEY (`id`),
  ADD KEY `id_vendor` (`id_vendor`),
  ADD KEY `id_kriteria` (`id_kriteria`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `criteria`
--
ALTER TABLE `criteria`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT untuk tabel `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT untuk tabel `vendor`
--
ALTER TABLE `vendor`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT untuk tabel `vendor_kriteria`
--
ALTER TABLE `vendor_kriteria`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- Ketidakleluasaan untuk tabel pelimpahan (Dumped Tables)
--

--
-- Ketidakleluasaan untuk tabel `vendor_kriteria`
--
ALTER TABLE `vendor_kriteria`
  ADD CONSTRAINT `vendor_kriteria_ibfk_1` FOREIGN KEY (`id_vendor`) REFERENCES `vendor` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `vendor_kriteria_ibfk_2` FOREIGN KEY (`id_kriteria`) REFERENCES `criteria` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
