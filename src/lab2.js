import java.util.Scanner;
class Student{
	String name;
	String registerNumber;
	long phoneNumber;
	
	void getDetails() {
		Scanner sc=new Scanner(System.in);
		
		System.out.println("Enter the student Details:");
		name=sc.nextLine();
		registerNumber=sc.nextLine();
		phoneNumber=sc.nextLong();
		
	}
	
	void printDetails() {
		System.out.println("\n -----student details-------");
		System.out.println("Name:"+name);
		System.out.println("Register number"+registerNumber);
		System.out.println("Phone number"+phoneNumber);
	}
}