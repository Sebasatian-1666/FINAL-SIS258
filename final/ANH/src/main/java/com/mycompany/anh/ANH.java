/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Project/Maven2/JavaApp/src/main/java/${packagePath}/${mainClassName}.java to edit this template
 */

package com.mycompany.anh;

import java.io.*;
import java.net.*;

public class ANH{
    public static void main(String[] args) throws IOException {
        try (Socket client = new Socket("localhost", 5002);
             BufferedReader in = new BufferedReader(new InputStreamReader(client.getInputStream()));
             PrintStream out = new PrintStream(client.getOutputStream());
             BufferedReader teclado = new BufferedReader(new InputStreamReader(System.in))) {

            String delServidor;
            while ((delServidor = in.readLine()) != null && !delServidor.equals("FIN")) {
                System.out.println(delServidor);
                String respuesta = teclado.readLine();
                if("s".equals(respuesta)){
                    do{
                    System.out.println("Introducir Motivo");
                    respuesta = teclado.readLine();
                    if (respuesta != null) break;
                    }while(respuesta == null);
                }
                if (respuesta == null) break;
            }
            System.out.println("Petición terminada");
        }
    }
}

