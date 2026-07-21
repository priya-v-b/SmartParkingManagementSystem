package com.example.park.util;

import java.io.File;
import java.nio.file.Path;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.client.j2se.MatrixToImageWriter;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.qrcode.QRCodeWriter;

public class QRCodeGenerator {

    public static String generateQRCode(String qrText) {

        try {

            // Save QR images in the project root qrcodes folder
            String folder = "qrcodes";

            File dir = new File(folder);

            if (!dir.exists()) {
                dir.mkdirs();
            }

            String fileName = "QR_" + qrText + ".png";
            String filePath = folder + File.separator + fileName;

            QRCodeWriter writer = new QRCodeWriter();

            BitMatrix bitMatrix = writer.encode(
                    qrText,
                    BarcodeFormat.QR_CODE,
                    300,
                    300
            );

            MatrixToImageWriter.writeToPath(
                    bitMatrix,
                    "PNG",
                    Path.of(filePath)
            );

            // Return URL path to access the QR image
            return "/qrcodes/" + fileName;

        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException("Failed to generate QR Code", e);
        }
    }
}