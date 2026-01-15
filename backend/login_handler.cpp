/*
    Abdo Pasha Platform - Backend Login Handler
    -------------------------------------------
    This C++ program handles the login logic.
    In a real server environment (like CGI, Crow, or Drogon), 
    this would accept HTTP requests, parse JSON, and validate credentials.
    
    Compilation:
    g++ login_handler.cpp -o login_handler

    Usage:
    ./login_handler <username> <password>
*/

#include <iostream>
#include <string>
#include <fstream>

using namespace std;

// Structure for User Data
struct User {
    string username;
    string password;
};

// Function availability check (Mock Database)
bool validateUser(string username, string password) {
    // In a real app, check database here
    // For this demo, we accept any username, but password must be > 3 chars
    if (password.length() >= 3) {
        return true;
    }
    return false;
}

int main(int argc, char* argv[]) {
    // Enable Arabic output in console (Windows specific, often needs configuration)
    // setlocale(LC_ALL, "ar_EG.utf8"); 
    
    cout << "===========================================" << endl;
    cout << "   Abdo Pasha Platform Backend Service     " << endl;
    cout << "   Created by: C++ Backend Unit            " << endl;
    cout << "===========================================" << endl;
    
    string username;
    string password;

    // Check if arguments are passed via command line
    if (argc == 3) {
        username = argv[1];
        password = argv[2];
    } else {
        // Interactive Mode
        cout << "[Backend] Waiting for credentials..." << endl;
        cout << "Username: ";
        cin >> username;
        cout << "Password: ";
        cin >> password;
    }

    cout << "\n[Processing] Validating credentials for: " << username << "..." << endl;

    if (validateUser(username, password)) {
        cout << "[Success] Access Granted." << endl;
        cout << "Welcome message: 'منور يا " << username << " يا باشا'" << endl;
        
        // Return 0 for success
        return 0;
    } else {
        cout << "[Error] Invalid Password. Minimum 3 characters required." << endl;
        cout << "Error message: 'الباسورد غلط يا هندسة'" << endl;
        
        // Return 1 for error
        return 1;
    }
}
