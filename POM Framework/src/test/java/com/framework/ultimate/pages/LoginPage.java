package com.framework.ultimate.pages;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.PageFactory;
import org.openqa.selenium.support.ui.Wait;

import com.framework.ultimate.utils.Reusable_Methods;

public class LoginPage {

	WebDriver driver;
    
	// register link
	@FindBy(xpath = "//*[@id=\"loginPanel\"]/p[2]/a" )
	WebElement registerLink;
	
	// register page is displayed or not
	@FindBy(xpath = "//*[@id=\"rightPanel\"]/h1")
	WebElement registerPageValidation;
	
	@FindBy(xpath = "//*[@id=\"customer.firstName\"]")
	WebElement firstName;
	
	@FindBy(xpath = "//*[@id=\"customer.lastName\"]")
	WebElement lastName;
	
	@FindBy(xpath = "//*[@id=\"customer.address.street\"]")
	WebElement address;
	
	@FindBy(xpath = "//*[@id=\"customer.address.city\"]")
	WebElement city;
	
	@FindBy(xpath = "//*[@id=\"customer.address.state\"]")
	WebElement state;
	
	@FindBy(xpath = "//*[@id=\"customer.address.zipCode\"]")
	WebElement zipCode;
	
	@FindBy(xpath = "//*[@id=\"customer.phoneNumber\"]")
	WebElement phone;
	
	@FindBy(xpath = "//*[@id=\"customer.ssn\"]")
	WebElement ssn;
	
	@FindBy(xpath = "//*[@id=\"customer.username\"]")
	WebElement userName;
	
	@FindBy(xpath = "//*[@id=\"customer.password\"]")
	WebElement password;
	
	@FindBy(xpath = "//*[@id=\"repeatedPassword\"]")
	WebElement confirmPassword;
	
	@FindBy(xpath = "//*[@id=\"customerForm\"]/table/tbody/tr[13]/td[2]/input")
	WebElement registerBtn;
	
	@FindBy(xpath = "//*[@id=\"loginPanel\"]/form/div[1]/input")
	WebElement usrName;
	
	@FindBy(xpath = "//*[@id=\"loginPanel\"]/form/div[2]/input")
	WebElement pass;
	
	@FindBy(xpath = "//*[@id=\"customerForm\"]/table/tbody/tr[13]/td[2]/input")
	WebElement loginBtn;
// --------------------------------------------------------------------------------------------//
	
	/* Constructor */
	public LoginPage(WebDriver driver) {
		this.driver = driver;		
		PageFactory.initElements(driver, this);
	}

	/* Actions */
	
	public void clickOnRegister() {
		
		registerLink.click();
		
	}
	
	// Validating register page is displayed ot not.
	public void validateRegisterPageIsDisplayed() {
		
		String actualText = registerPageValidation.getText();
		String expectedText = "Signing up is easy!";
		
		if(actualText.equals(expectedText)) {
			System.out.println("The registration page is displayed");
		} else {
			System.out.println("The registration page is not displayed");
		}
		
	}
	
	// register for a new account
	public void registerAccount(String fName, String lName, 
			String psnlAddress, String cityName, String stateName, 
			String Zipcode, String phoneNum, String ssnNum, 
			String username, String pass, String confirmPass) {
		
		firstName.sendKeys(fName);
		lastName.sendKeys(lName);
		address.sendKeys(psnlAddress);
		city.sendKeys(cityName);
		state.sendKeys(stateName);
		zipCode.sendKeys(Zipcode);
		phone.sendKeys(phoneNum);
		ssn.sendKeys(ssnNum);
		userName.sendKeys(username);
		password.sendKeys(pass);
		confirmPassword.sendKeys(confirmPass);
		
	}
	
	// Sign in
	public void login(String userName, String password) throws InterruptedException {
		usrName.sendKeys(userName);
		pass.sendKeys(password);
		loginBtn.click();
	}

}