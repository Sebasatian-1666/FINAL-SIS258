package com.mycompany.central;
import java.io.*;
import java.net.*;

public class Central {
  public static void main(String[] args) throws IOException {
        try (ServerSocket server = new ServerSocket(5002)) {
            System.out.println("Central en línea");
            while (true) {
                Socket client = server.accept();
                new Thread(() -> controlar(client)).start();
            }
        }
    }

    static void controlar(Socket client) {
        boolean bloqueado=false;
         String estado;
         String placa="1234ABC";
         double saldo=12.5;
         String motivo = null;
        try (client;
             BufferedReader in = new BufferedReader(new InputStreamReader(client.getInputStream()));
             PrintStream out = new PrintStream(client.getOutputStream())) {

            String linea;
            do {
                out.println("Estado: ");
                out.println("Placa: " + placa);
                out.println("Saldo: " + saldo);
                out.println("Bloquear (s/n)");
                linea = in.readLine();
                if("s".equals(linea.toLowerCase())){
                    bloqueado=true;
                    motivo = in.readLine();
                }
            } while ("s".equalsIgnoreCase(linea));
            if (bloqueado){
                estado = "bloqueado";
            }else{
                estado = "habilitado";
            }
            System.out.println("Placa: "+ placa + " está " + estado);
            if(bloqueado){
                System.out.println("Por Motivos" + motivo);
            }
        } catch (Exception e) {
            System.out.println("cliente desconectado: " + e.getMessage());
        }
    }
}
