add('sql','mudah','Tabel contoh, CREATE, INSERT','Semua contoh SQL memakai tabel ini.',`
CREATE TABLE departemen (
    id INT PRIMARY KEY,
    nama VARCHAR(50) NOT NULL
);
CREATE TABLE karyawan (
    id INT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    gaji INT DEFAULT 0,
    masuk DATE,
    dept_id INT,
    atasan_id INT,
    FOREIGN KEY (dept_id) REFERENCES departemen(id)
);
INSERT INTO departemen VALUES (1,'IT'), (2,'HRD'), (3,'Gudang');
INSERT INTO karyawan VALUES
(1,'Ani',9000000,'2022-01-10',1,NULL),
(2,'Budi',7000000,'2023-03-01',1,1),
(3,'Cici',6000000,'2024-07-15',2,1),
(4,'Dedi',7000000,'2025-02-20',NULL,2);
`);
add('sql','mudah','SELECT, WHERE, ORDER BY, LIMIT','Filter dan urutkan.',`
SELECT * FROM karyawan;
SELECT nama, gaji FROM karyawan WHERE gaji > 6500000 ORDER BY gaji DESC;
SELECT * FROM karyawan WHERE nama LIKE 'A%';
SELECT * FROM karyawan WHERE gaji BETWEEN 6000000 AND 8000000;
SELECT * FROM karyawan WHERE dept_id IN (1, 2);
SELECT * FROM karyawan WHERE dept_id IS NULL;
SELECT DISTINCT dept_id FROM karyawan;
SELECT * FROM karyawan ORDER BY id LIMIT 2 OFFSET 2;
`);
add('sql','mudah','UPDATE dan DELETE','Jangan lupa WHERE.',`
UPDATE karyawan SET gaji = gaji + 500000 WHERE dept_id = 1;
DELETE FROM karyawan WHERE id = 4;
-- DROP TABLE nama_tabel;      hapus tabel
-- TRUNCATE TABLE nama_tabel;  kosongkan tabel
`);
add('sql','sedang','JOIN','INNER, LEFT, dan self join.',`
-- Hanya yang punya pasangan
SELECT k.nama, d.nama AS departemen
FROM karyawan k
INNER JOIN departemen d ON d.id = k.dept_id;

-- Semua karyawan, walau tanpa departemen
SELECT k.nama, d.nama AS departemen
FROM karyawan k
LEFT JOIN departemen d ON d.id = k.dept_id;

-- Departemen tanpa karyawan
SELECT d.nama FROM departemen d
LEFT JOIN karyawan k ON k.dept_id = d.id
WHERE k.id IS NULL;

-- Self join: nama atasan
SELECT k.nama, a.nama AS atasan
FROM karyawan k
LEFT JOIN karyawan a ON a.id = k.atasan_id;
`);
add('sql','sedang','Agregat, GROUP BY, HAVING','WHERE sebelum grouping, HAVING sesudahnya.',`
SELECT COUNT(*), SUM(gaji), AVG(gaji), MIN(gaji), MAX(gaji) FROM karyawan;

SELECT d.nama, COUNT(k.id) AS jumlah, COALESCE(SUM(k.gaji), 0) AS total
FROM departemen d
LEFT JOIN karyawan k ON k.dept_id = d.id
GROUP BY d.id, d.nama
HAVING COUNT(k.id) >= 1
ORDER BY total DESC;

SELECT nama,
  CASE WHEN gaji >= 8000000 THEN 'Tinggi'
       WHEN gaji >= 6500000 THEN 'Sedang'
       ELSE 'Rendah' END AS kategori
FROM karyawan;
`);
add('sql','susah','Gaji tertinggi ke-2, subquery, duplikat','Soal favorit.',`
-- Gaji tertinggi ke-2
SELECT MAX(gaji) FROM karyawan
WHERE gaji < (SELECT MAX(gaji) FROM karyawan);

-- Gaji di atas rata-rata departemennya
SELECT nama, gaji FROM karyawan k
WHERE gaji > (SELECT AVG(gaji) FROM karyawan WHERE dept_id = k.dept_id);

-- Cari nilai duplikat
SELECT gaji, COUNT(*) AS jumlah FROM karyawan
GROUP BY gaji HAVING COUNT(*) > 1;

-- Departemen yang punya karyawan
SELECT nama FROM departemen d
WHERE EXISTS (SELECT 1 FROM karyawan k WHERE k.dept_id = d.id);
`);
add('sql','susah','Window function dan CTE','MySQL 8 ke atas.',`
-- Peringkat gaji per departemen
SELECT nama, dept_id, gaji,
  ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY gaji DESC) AS nomor,
  RANK()       OVER (ORDER BY gaji DESC) AS peringkat,
  DENSE_RANK() OVER (ORDER BY gaji DESC) AS peringkat_rapat,
  SUM(gaji)    OVER (ORDER BY id) AS total_berjalan
FROM karyawan;

-- Gaji tertinggi tiap departemen
WITH urut AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY gaji DESC) AS rn
  FROM karyawan
)
SELECT nama, dept_id, gaji FROM urut WHERE rn = 1;
`);
add('sql','susah','Index, transaction, view, normalisasi','Teori yang sering ditanyakan (MySQL).',`
CREATE INDEX idx_nama ON karyawan(nama);

CREATE VIEW v_karyawan AS
SELECT k.nama, d.nama AS departemen
FROM karyawan k LEFT JOIN departemen d ON d.id = k.dept_id;

START TRANSACTION;
UPDATE karyawan SET gaji = gaji - 100000 WHERE id = 1;
UPDATE karyawan SET gaji = gaji + 100000 WHERE id = 2;
COMMIT;   -- atau ROLLBACK;

-- 1NF: satu kolom satu nilai
-- 2NF: 1NF + kolom bergantung pada seluruh primary key
-- 3NF: 2NF + tidak ada ketergantungan antar kolom non-key
-- ACID: Atomicity, Consistency, Isolation, Durability
`);
