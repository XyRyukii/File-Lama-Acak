import java.util.Scanner;

public class KonversiNilai {
    static String hurufMutu(double nilai) {
        if (nilai >= 85) return "A";
        if (nilai >= 75) return "B";
        if (nilai >= 65) return "C";
        if (nilai >= 50) return "D";
        return "E";
    }

    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        System.out.print("Masukkan nilai (0-100): ");
        double nilai = input.nextDouble();

        if (nilai < 0 || nilai > 100) {
            System.out.println("Nilai harus antara 0 sampai 100.");
        } else {
            System.out.println("Huruf mutu: " + hurufMutu(nilai));
        }
        input.close();
    }
}
