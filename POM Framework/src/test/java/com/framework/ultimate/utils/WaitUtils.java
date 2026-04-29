package com.framework.ultimate.utils;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;

import io.github.bonigarcia.wdm.WebDriverManager;

public class WaitUtils {

	WebDriver driver;
    
	@BeforeMethod
	public void setup() {

		WebDriverManager.chromedriver().setup();
		driver = new ChromeDriver();
		driver.get("www.google.com");

	}
	
	@AfterMethod
	public void tearDown() {
		driver = new ChromeDriver();
		driver.quit();
		
	}

}