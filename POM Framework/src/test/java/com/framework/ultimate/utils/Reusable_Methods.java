package com.framework.ultimate.utils;

import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

public class Reusable_Methods {

	WebDriver driver;
    
	    public static void handleCaptcha(WebDriver driver) {
	        try {
	            List<WebElement> captchaFrames = driver.findElements(By.cssSelector("iframe[title*='challenge']"));
	            if (!captchaFrames.isEmpty()) {
	                driver.switchTo().frame(captchaFrames.get(0));
	                WebElement checkBox = driver.findElement(By.id("recaptcha-anchor"));
	                if (checkBox.isDisplayed()) {
	                    checkBox.click();
	                    Thread.sleep(2000); // Wait for verification to complete
	                }
	                driver.switchTo().defaultContent();
	            }
	        } catch (Exception e) {
	            System.out.println("CAPTCHA not present or already passed.");
	        }
	    }
	}