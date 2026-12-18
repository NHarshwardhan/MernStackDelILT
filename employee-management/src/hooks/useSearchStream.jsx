import { useState, useRef, useEffect } from "react";
import  { Subject, debounceTime, map, distinctUntilChanged } from "rxjs"

export const useSearchStream = () => {

     const [searchTerm, setSearchTerm] = useState("");

     const searchSubject = useRef(new Subject());


  useEffect(() => {
    const subscription = searchSubject.current
     .pipe(
            debounceTime(500),
            map((value) => value.trim()),
            distinctUntilChanged()
       )
    .subscribe((value) => { setSearchTerm(value); });

    return () => { subscription.unsubscribe(); };
  }, []);

  const handleSearch = (value) => { searchSubject.current.next(value); };


  return { searchTerm, handleSearch };
};



