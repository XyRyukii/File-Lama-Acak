mata_kuliah = [
    ("Dasar Pemrograman", 3, 3.7),
    ("Aljabar Linear", 3, 3.3),
    ("Fisika Dasar", 2, 3.5),
    ("Bahasa Indonesia", 2, 4.0),
]

total_sks = sum(sks for _, sks, _ in mata_kuliah)
total_poin = sum(sks * bobot for _, sks, bobot in mata_kuliah)
ipk = total_poin / total_sks

for nama, sks, bobot in mata_kuliah:
    print(f"{nama}: {sks} SKS, bobot {bobot}")

print(f"Total SKS: {total_sks}")
print(f"IPK: {ipk:.2f}")
