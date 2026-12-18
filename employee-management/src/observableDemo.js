// import { Observable } from "rxjs";

// const accountObservable = new Observable((subscriber) => {
//   subscriber.next("Account Created");
//   subscriber.next("Money Deposited");
//   subscriber.next("Balance Updated");
//   subscriber.complete();
// });

// accountObservable.subscribe({
//   next: (value) => console.log(value),
//   error: (error) => console.log(error),
//   complete: () => console.log("Stream completed")
// });
// ============================================

    // import { Subject } from "rxjs";

    // const transactionSubject = new Subject();

    // transactionSubject.subscribe((msg) => console.log("Dashboard:", msg));
    // transactionSubject.subscribe((msg) => console.log("Notification:", msg));

    // transactionSubject.next("New transaction completed");
    // transactionSubject.next("Account balance updated");

// =============================
// import { of } from "rxjs";
// import { map } from "rxjs/operators";

// const transactions = of(1000, 2000, 3000);  // return data stream

// transactions
//     .pipe( 
//            map(
//                  (amount) => `Deposited Amount: ₹${amount}`) 
//      )
//   .subscribe((value) => console.log(value));


// ===================
import { Subject } from "rxjs";
import { debounceTime } from "rxjs/operators";

const searchSubject = new Subject();

searchSubject.pipe(debounceTime(500)).subscribe((value) => {
  console.log("Search API called:", value);
});

searchSubject.next("R"); 
searchSubject.next("RA");
searchSubject.next("RAH"); 
searchSubject.next("RAHU");
searchSubject.next("RAHUL");