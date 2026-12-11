window.EXAM_CONFIG = {
  title: "Java Assignment: Switch Statements (Medium Level)",
  badgeText: "JAVA SWITCH",
  durationMinutes: 60,
  storageKeyPrefix: "java_assign_switch_med"
};

window.QUESTIONS = [
  // =========================================================================
  // PART 1: 4 OUTPUT-BASED QUESTIONS (MEDIUM LEVEL)
  // =========================================================================
  {
    id: "sw_out_1",
    type: "mcq",
    marks: 2,
    title: "Question 1 (Output) — Fall-Through Without break",
    body: `
      <p>What is the exact output of the following Java code segment?</p>
      <div class="prompt-snippet">int x = 2;
int total = 10;
switch (x) {
    case 1:
        total += 5;
    case 2:
        total += 10;
    case 3:
        total += 15;
        break;
    default:
        total += 20;
}
System.out.println(total);</div>
    `,
    options: [
      "20",
      "35",
      "55",
      "50"
    ],
    correctAnswer: "B"
  },
  {
    id: "sw_out_2",
    type: "mcq",
    marks: 2,
    title: "Question 2 (Output) — Default Placement & Fall-Through",
    body: `
      <p>What is printed when the following code runs?</p>
      <div class="prompt-snippet">char grade = 'D';
switch (grade) {
    default:
        System.out.print("Try ");
    case 'A':
        System.out.print("Great ");
    case 'B':
        System.out.print("Good ");
        break;
    case 'C':
        System.out.print("Fair ");
}</div>
    `,
    options: [
      "Try ",
      "Try Great Good ",
      "Try Great Good Fair ",
      "Compilation Error: default must be at the end"
    ],
    correctAnswer: "B"
  },
  {
    id: "sw_out_3",
    type: "mcq",
    marks: 2,
    title: "Question 3 (Output) — String Switch & Case Sensitivity",
    body: `
      <p>Determine the output of the following program snippet:</p>
      <div class="prompt-snippet">String mode = "Java";
int score = 0;
switch (mode.toLowerCase()) {
    case "python":
        score = 10;
        break;
    case "java":
        score += 25;
    case "c++":
        score += 5;
        break;
    default:
        score = -1;
}
System.out.println("Score: " + score);</div>
    `,
    options: [
      "Score: -1",
      "Score: 25",
      "Score: 30",
      "Score: 0"
    ],
    correctAnswer: "C"
  },
  {
    id: "sw_out_4",
    type: "mcq",
    marks: 2,
    title: "Question 4 (Output) — Arithmetic Expression in Switch",
    body: `
      <p>What will be displayed on the console when this code executes?</p>
      <div class="prompt-snippet">int a = 7, b = 3;
switch (a % b + 1) {
    case 1:
        System.out.println("One");
        break;
    case 2:
        System.out.println("Two");
        break;
    case 3:
        System.out.println("Three");
        break;
    default:
        System.out.println("Other");
}</div>
    `,
    options: [
      "One",
      "Two",
      "Three",
      "Other"
    ],
    correctAnswer: "B"
  },

  // =========================================================================
  // PART 2: 6 WRITE-A-PROGRAM QUESTIONS (MEDIUM LEVEL — RUNNABLE IN JAVA)
  // =========================================================================
  {
    id: "sw_code_5",
    type: "code",
    marks: 5,
    fileName: "SmartCalculator.java",
    title: "Question 5 (Program) — Menu-Driven Arithmetic & Power Calculator",
    body: `
      <p>Write a Java program using a <code class="inline-code">switch</code> statement that reads two numbers (<code class="inline-code">double a, b</code>) and an operator character (<code class="inline-code">'+'</code>, <code class="inline-code">'-'</code>, <code class="inline-code">'*'</code>, <code class="inline-code">'/'</code>, or <code class="inline-code">'^'</code> for power).</p>
      <ul>
        <li>Perform the corresponding calculation and print the result.</li>
        <li>For <code class="inline-code">'/'</code>, check if <code class="inline-code">b == 0</code> and print <code class="inline-code">"Cannot divide by zero"</code> instead of dividing.</li>
        <li>For <code class="inline-code">'^'</code>, use <code class="inline-code">Math.pow(a, b)</code>.</li>
        <li>For any other character, print <code class="inline-code">"Invalid Operator"</code>.</li>
      </ul>
      <div class="prompt-snippet">Sample Input (in Standard Input box):
5
3
^

Sample Output:
Result: 125.0</div>
    `,
    starterCode: `import java.util.Scanner;

class prog {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double a = sc.nextDouble();
        double b = sc.nextDouble();
        char op = sc.next().charAt(0);

        // Write your switch statement below
        
    }
}`
  },
  {
    id: "sw_code_6",
    type: "code",
    marks: 5,
    fileName: "ShippingZoneBill.java",
    title: "Question 6 (Program) — Parcel Shipping Cost by Zone",
    body: `
      <p>A courier service calculates shipping charges based on a <strong>Zone Code</strong> (<code class="inline-code">'N'</code>, <code class="inline-code">'S'</code>, <code class="inline-code">'E'</code>, <code class="inline-code">'W'</code> — handle both uppercase and lowercase) and <strong>parcel weight in kg</strong> (<code class="inline-code">double weight</code>):</p>
      <div class="prompt-snippet">Zone 'N' (North) : $5.00 per kg
Zone 'S' (South) : $6.50 per kg
Zone 'E' (East)  : $7.00 per kg
Zone 'W' (West)  : $8.25 per kg</div>
      <ul>
        <li>If <code class="inline-code">weight &gt; 10</code>, apply a <strong>10% discount</strong> on the total cost.</li>
        <li>If an invalid zone character is entered, print <code class="inline-code">"Invalid Zone"</code>.</li>
      </ul>
      <div class="prompt-snippet">Sample Input:
s
12

Sample Output:
Total Shipping Cost: $70.2</div>
    `,
    starterCode: `import java.util.Scanner;

class prog {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char zone = sc.next().charAt(0);
        double weight = sc.nextDouble();

        // Use switch (handling both uppercase and lowercase) to compute total cost
        
    }
}`
  },
  {
    id: "sw_code_7",
    type: "code",
    marks: 5,
    fileName: "DaysInMonth.java",
    title: "Question 7 (Program) — Days in a Month (with Leap Year Check)",
    body: `
      <p>Write a Java program that takes a <strong>month number</strong> (<code class="inline-code">1</code> to <code class="inline-code">12</code>) and a <strong>year</strong> (e.g., <code class="inline-code">2024</code>) from the user and uses a <code class="inline-code">switch</code> statement (with grouped cases) to print the number of days in that month.</p>
      <ul>
        <li>Months 1, 3, 5, 7, 8, 10, 12 → <code class="inline-code">31 days</code></li>
        <li>Months 4, 6, 9, 11 → <code class="inline-code">30 days</code></li>
        <li>Month 2 → <code class="inline-code">29 days</code> if leap year, otherwise <code class="inline-code">28 days</code>. <em>(Leap year rule: divisible by 400, OR divisible by 4 and not by 100)</em>.</li>
        <li>Any other month number → <code class="inline-code">"Invalid Month"</code></li>
      </ul>
      <div class="prompt-snippet">Sample Input:
2
2024

Sample Output:
29 days</div>
    `,
    starterCode: `import java.util.Scanner;

class prog {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int month = sc.nextInt();
        int year = sc.nextInt();

        // Use grouped switch cases and leap-year logic for February
        
    }
}`
  },
  {
    id: "sw_code_8",
    type: "code",
    marks: 5,
    fileName: "SeasonFinder.java",
    title: "Question 8 (Program) — String Switch: Month Name to Season",
    body: `
      <p>Write a Java program that reads a month name as a <code class="inline-code">String</code> (e.g., <code class="inline-code">"March"</code>, <code class="inline-code">"DECEMBER"</code>) and uses a <code class="inline-code">switch</code> statement on the lowercase month name to print its season:</p>
      <div class="prompt-snippet">"december", "january", "february"  → Winter
"march", "april", "may"            → Spring
"june", "july", "august"           → Summer
"september", "october", "november" → Autumn
Anything else                      → Invalid Month</div>
      <div class="prompt-snippet">Sample Input:
October

Sample Output:
Season: Autumn</div>
    `,
    starterCode: `import java.util.Scanner;

class prog {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String month = sc.next();

        // Convert to lowercase and use a String switch statement
        
    }
}`
  },
  {
    id: "sw_code_9",
    type: "code",
    marks: 5,
    fileName: "MiniATM.java",
    title: "Question 9 (Program) — ATM Transaction Simulator",
    body: `
      <p>An account starts with a balance of <code class="inline-code">1000.0</code>. Write a Java program that reads a menu choice (<code class="inline-code">1</code> = Check Balance, <code class="inline-code">2</code> = Deposit, <code class="inline-code">3</code> = Withdraw):</p>
      <ul>
        <li><strong>Case 1:</strong> Print <code class="inline-code">"Balance: " + balance</code>.</li>
        <li><strong>Case 2:</strong> Read a deposit amount. If positive, add it to <code class="inline-code">balance</code> and print the updated balance; otherwise print <code class="inline-code">"Invalid Amount"</code>.</li>
        <li><strong>Case 3:</strong> Read a withdrawal amount. If it is positive and <code class="inline-code">&lt;= balance</code>, deduct it and print the updated balance; otherwise print <code class="inline-code">"Insufficient Funds"</code>.</li>
        <li><strong>Default:</strong> Print <code class="inline-code">"Invalid Choice"</code>.</li>
      </ul>
      <div class="prompt-snippet">Sample Input:
3
350

Sample Output:
Updated Balance: 650.0</div>
    `,
    starterCode: `import java.util.Scanner;

class prog {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double balance = 1000.0;
        int choice = sc.nextInt();

        // Handle choices 1, 2, and 3 using a switch statement
        
    }
}`
  },
  {
    id: "sw_code_10",
    type: "code",
    marks: 5,
    fileName: "CharClassifier.java",
    title: "Question 10 (Program) — Character Classifier Using Switch",
    body: `
      <p>Write a Java program that reads a single character <code class="inline-code">ch</code> from the user:</p>
      <ul>
        <li>First check if <code class="inline-code">Character.isLetter(ch)</code> is true. If so, convert <code class="inline-code">ch</code> to lowercase and use a <code class="inline-code">switch</code> statement to print <code class="inline-code">"Vowel"</code> (for a, e, i, o, u) or <code class="inline-code">"Consonant"</code> (default).</li>
        <li>If <code class="inline-code">Character.isDigit(ch)</code> is true, print <code class="inline-code">"Digit"</code>.</li>
        <li>Otherwise, print <code class="inline-code">"Special Character"</code>.</li>
      </ul>
      <div class="prompt-snippet">Sample Input:
E

Sample Output:
Vowel</div>
    `,
    starterCode: `import java.util.Scanner;

class prog {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char ch = sc.next().charAt(0);

        // Classify ch as Vowel, Consonant, Digit, or Special Character
        
    }
}`
  }
];
