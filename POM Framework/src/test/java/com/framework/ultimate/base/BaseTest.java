package com.framework.ultimate.base;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;

import io.github.bonigarcia.wdm.WebDriverManager;

public class BaseTest {

	protected WebDriver driver;
	public String url = "https://parabank.parasoft.com/parabank/index.htm";
    
	@BeforeMethod
	public void setup() {

		WebDriverManager.chromedriver().setup();
		driver = new ChromeDriver();
		driver.get(url);

	}
	
		@AfterMethod
		public void tearDown() {
		    if (driver != null) {
		        driver.quit();
		    }
		}
		
	}