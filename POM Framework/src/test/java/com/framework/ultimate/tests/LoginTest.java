package com.framework.ultimate.tests;

import org.openqa.selenium.WebDriver;
import org.testng.annotations.Test;

import com.framework.ultimate.base.BaseTest;
import com.framework.ultimate.pages.LoginPage;

public class LoginTest extends BaseTest {

    
    @Test
    public void EndToEndTesting() {
    	
    	LoginPage login = new LoginPage(driver);
    	login.clickOnRegister();
    	login.validateRegisterPageIsDisplayed();
    	login.registerAccount("Salman","Raza", "Daraundha", "Siwan",
    			              "Bihar", "841233", "9773782031",
    			              "456-789", "salmanraza1306", "admin", "admin");
    	try {
			login.login("salmanraza1306", "admin");
		} catch (InterruptedException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}

    	}
    
    
}