// Short Circuit

// 1
let a=5;

let xp1 = (((4 + 5) & "abc") || false + "test") * (a-- || --a) || (false && (++a + 1)) * "end";

// (4 + 5) = 9
// 9 & "abc" = 0
// false + "test" = "falsetest"
// 0 || "falsetest" = "falsetest"
// a-- = 4 (a ab 3 ho gaya)
// 4 || --a = 4
// "falsetest" * 4 = NaN
// false && (++a + 1) = false
// false * "end" = NaN
// NaN || NaN = NaN

// final:
// xp1 = NaN
// a = 3


// 2
let exp2 = 10 * "foo" && 5 + (++a) || ("bar") & (false + "test") || 0 && true;

// 10 * "foo" = NaN
// NaN && 5 + (++a) = NaN
// ++a = 4
// 5 + 4 = 9
// NaN || 9 = 9
// "bar" & "falsetest" = 0
// 9 || 0 = 9
// 0 && true = 0
// 9 || 0 = 9

// exp2 = 9
// a = 4

// 3
let exp3 = 3 + (a-- || "start") * 4 && (-a + "value") * (1 + 2) + "result";

// a-- = 4 (a = 3)
// 4 || "start" = 4
// 4 * 4 = 16
// -a = -3
// -3 + "value" = "-3value"
// 1 + 2 = 3
// "-3value" * 3 = NaN
// 16 && NaN = NaN
// 3 + NaN = NaN
// NaN + "result" = "NaNresult"

// exp3 = "NaNresult"
// a = 3

// 4
let exp4 = "hello" * (++a + true) || (2 + 3 + "abc") * (0 + 1) + "xyz" && 0;

// ++a = 4
// true = 1
// 4 + 1 = 5
// "hello" * 5 = NaN
// 2 + 3 + "abc" = "5abc"
// 0 + 1 = 1
// "5abc" * 1 = NaN
// NaN + "xyz" = "NaNxyz"
// "NaNxyz" && 0 = 0
// NaN || 0 = 0

// exp4 = 0
// a = 4

// 5
let exp5 = (true || (0 + 1) * "test" && 4) || (false && 3 + "value") * a-- + 2;

// true || anything = true
// true || ... = true
// false && ... = false
// false * a-- = 0
// 0 + 2 = 2
// true || 2 = true

// exp5 = true
// a = 4


// 6
let exp6 = ++a + "abc" && (4 * 2) + 3 || (0 + 1) && (3 * "hello") || a--;

// ++a = 5
// 5 + "abc" = "5abc"
// "5abc" && 8 + 3 = 11
// 11 || (1 && NaN) || a--
// 1 && NaN = NaN
// 11 || NaN = 11

// exp6 = 11
// a-- never used (short-circuit)
// a = 5

// 7
let exp7 = ("foo" + 5) * (++a + true) || 2 * 3 + (true + 2) || "result";

// "foo5" * ...
// ++a = 6
// true = 1
// 6 + 1 = 7
// "foo5" * 7 = NaN
// 2 * 3 = 6
// true + 2 = 3
// 6 + 3 = 9
// NaN || 9 = 9

// exp7 = 9
// a = 6

// 8
let exp8 = (0 + 1) && (true + 0) || (false + "test") * 4 & 3 + 2 || "value";

// 1 && 1 = 1
// false + "test" = "falsetest"
// "falsetest" * 4 = NaN
// NaN & (3 + 2 = 5) = 0
// 1 || 0 = 1

// exp8 = 1

// 9
let exp9 = 3 * "abc" + (true + 1) || (++a + "test") && (3 + "result") || null;

// 3 * "abc" = NaN
// true + 1 = 2
// NaN + 2 = NaN
// ++a = 7
// 7 + "test" = "7test"
// 3 + "result" = "3result"
// "7test" && "3result" = "3result"
// NaN || "3result" = "3result"

// exp9 = "3result"
// a = 7

// 10
let exp10 = (++a + false) && "start" || 0 + 1 & "value" || 5 * "end" && a++;

// ++a = 8
// 8 + false = 8
// 8 && "start" = "start"
// "start" || ... = "start"

// exp10 = "start"
// a++ NOT executed
// a = 8

// 11
let exp11 = (false && "hello") + (++a || 3 + "test") * 4 || 5 * "abc" & 0;

// false && "hello" = false
// ++a = 9
// 9 || "3test" = 9
// 9 * 4 = 36
// false + 36 = "false36"
// 36 truthy → skip right side

// exp11 = "false36"
// a = 9

// 12
let exp12 = "hello" * (true + 0) + 2 || (false + 1) * 3 & "result" || 4 + "test";

// true + 0 = 1
// "hello" * 1 = NaN
// NaN + 2 = NaN
// false + 1 = 1
// 1 * 3 = 3
// 3 & "result" = 0
// 0 || "4test" = "4test"

// exp12 = "4test"

// 13
let exp13 = 5 * (a++ || false) + 2 && (false + "test") || 3 * "end" && 4;

// a++ = 9 (a = 10)
// 9 || false = 9
// 5 * 9 = 45
// 45 + 2 = 47
// false + "test" = "falsetest"
// 47 && "falsetest" = "falsetest"
// 3 * "end" = NaN
// NaN && 4 = NaN
// "falsetest" || NaN = "falsetest"

// exp13 = "falsetest"
// a = 10

// 14
let exp14 = (false + "abc") * 2 || (-a + 1) * "start" + 3 && 4 || "end";

// false + "abc" = "falseabc"
// "falseabc" * 2 = NaN
// -a + 1 = -10 + 1 = -9
// -9 * "start" = NaN
// NaN + 3 = NaN
// NaN && 4 = NaN
// NaN || "end" = "end"

// exp14 = "end"

// 15
let exp15 = (0 + "foo") * 3 + (true && "result") || "start" + (++a + 1) * 4;

// "0foo" * 3 = NaN
// true && "result" = "result"
// NaN + "result" = "NaNresult"
// "NaNresult" || ...
// ++a = 11
// 11 + 1 = 12
// 12 * 4 = 48
// "start" + 48 = "start48"
// "NaNresult" truthy → skip next

// exp15 = "NaNresult"
// a = 11

// 16
let exp16 = 2 * "end" || (false && true) || "start" + (-a + 2) * 5 && null;

// 2 * "end" = NaN
// false && true = false
// -a + 2 = -11 + 2 = -9
// -9 * 5 = -45
// "start" + -45 = "start-45"
// "start-45" && null = null
// NaN || false || null = null

// exp16 = null

// 17
let exp17 = 3 + 2 * ("test" + a--) && (false + 3) * 5 || 0 + "value" && 4;

// "test11"
// "test11" * 2 = NaN
// 3 + NaN = NaN
// false + 3 = "3"
// "3" * 5 = 15
// NaN && 15 = NaN
// 0 + "value" = "0value"
// "0value" && 4 = 4
// NaN || 4 = 4

// exp17 = 4
// a = 10

// 18
let exp18 = "start" && (false || 2 * "end") || (++a + 1) * 3 + "result" && 0;

// 2 * "end" = NaN
// false || NaN = NaN
// "start" && NaN = NaN
// ++a = 11
// 11 + 1 = 12
// 12 * 3 = 36
// 36 + "result" = "36result"
// "36result" && 0 = 0
// NaN || 0 = 0

// exp18 = 0
// a = 11

// 19
let exp19 = ((5 + 1) && "foo") || (++a + 2) * (false + 3) + "test" && 7;

// 5 + 1 = 6
// 6 && "foo" = "foo"
// "foo" || ... = "foo"

// exp19 = "foo"
// a NOT incremented → a = 11

// 20
let exp20 = 2 * 3 + "hello" && (false + ++a) * "result" || "end" + 5 || 0;

// 2 * 3 = 6
// 6 + "hello" = "6hello"
// false + ++a = "11" (a = 12)
// "11" * "result" = NaN
// "6hello" && NaN = NaN
// "end" + 5 = "end5"
// NaN || "end5" = "end5"

// exp20 = "end5"
// a = 12

// 21
let exp21 = 5 * (true + ++a) && ("test" + false) || 7 * (true + 2) + "value";

// ++a = 13
// true + 13 = 14
// 5 * 14 = 70
// "testfalse"
// 70 && "testfalse" = "testfalse"
// skip next

// exp21 = "testfalse"

// 23
let exp23 = (false && 2) || ((a++ + 1) * "end" && "start") || 4 * 5 && "result";

// false && 2 = false
// a++ = 13  (a = 14)
// 13 + 1 = 14
// 14 * "end" = NaN
// NaN && "start" = NaN
// 4 * 5 = 20
// 20 && "result" = "result"
// false || NaN || "result" = "result"

// exp23 = "result"
// a = 14

// 24
let exp24 = 3 + 2 * "test" || (false + a--) * "hello" && "world" + 1 || 2;

// 2 * "test" = NaN
// 3 + NaN = NaN
// false + a-- = 0 + 0 = 0  (a = -1)
// 0 * "hello" = NaN
// "world" + 1 = "world1"
// NaN && "world1" = NaN
// NaN || NaN || 2 = 2

// exp24 = 2
// a = -1

// 25
let exp25 = (3 + 4) * "false" || (a-- && 5) || "start" + 1 + "test" && 0;

// 3 + 4 = 7
// 7 * "false" = NaN
// a-- && 5 = 0 && 5 → 0 (a = -1)
// NaN || 0 = 0
// Right side skipped

// exp25 = 0
// a = -1

// 26
let exp26 = "hello" && 3 * 2 + (a++ + 1) || (false + true) * "result" + "end";

// 3 * 2 = 6
// a++ + 1 = -1 + 1 = 0  (a = 0)
// 6 + 0 = 6
// "hello" && 6 = 6
// Right side skipped

// exp26 = 6
// a = 0

// 27
let exp27 = 3 * "test" + (true + 2) && (false || "value") || "start" + a++;

// 3 * "test" = NaN
// true + 2 = 3
// NaN + 3 = NaN
// NaN && ("value") = NaN
// "start" + a++ = "start0"  (a = 1)
// NaN || "start0" = "start0"

// exp27 = "start0"
// a = 1

// 28
let exp28 = (false + 1) * "hello" || 3 + (a-- && 5) * "result" || "world";

// false + 1 = 1
// 1 * "hello" = NaN
// a-- && 5 = 1 && 5 → 5 (a = 0)
// 5 * "result" = NaN
// 3 + NaN = NaN
// NaN || "world" = "world"

// exp28 = "world"
// a = 0

// 29
let exp29 = "start" + 2 * (true || 1) && (false || "value") * 5 + "result";

// true || 1 = true → 1
// 2 * 1 = 2
// "start" + 2 = "start2"
// false || "value" = "value"
// "value" * 5 = NaN
// NaN + "result" = "NaNresult"
// "start2" && "NaNresult" = "NaNresult"

// exp29 = "NaNresult"
// a = 0

// 30
let exp30 = (true + 3) * "test" || 1 * 5 && (false + "value") + "end" || a--;

// true + 3 = 4
// 4 * "test" = NaN
// 1 * 5 = 5
// false + "value" = "0value"
// "0value" + "end" = "0valueend"
// NaN || "0valueend" || a-- = "0valueend"

// exp30 = "0valueend"
// a = 0 (not decremented due to short-circuit)

// 32
let exp32 = (0 + 3) * (true + false) || 5 * "hello" + 2 && (false + "test");

// 0 + 3 = 3
// true + false = 1
// 3 * 1 = 3
// 3 → truthy, right side skipped

// exp32 = 3
// a = 0

// 33
let exp33 = 2 + 3 && ("end" + a++) || (false + "test") * 4 & 5;

// 2 + 3 = 5
// "end" + a++ = "end0"  (a = 1)
// "end0" → truthy, right side skipped

// exp33 = "end0"
// a = 1

// 34
let exp34 = "hello" + 4 * (false + a--) || 3 && "start" + 1 || (true + "test");

// false + a-- = 0 + 1 = 1  (a = 0)
// 4 * 1 = 4
// "hello" + 4 = "hello4"
// "hello4" → truthy, short-circuit

// exp34 = "hello4"
// a = 0

// 35
let exp35 = "start" && (a-- || "test") * 4 + 5 && (false + "end") || 2;

// a-- = 0 → truthy (a = -1)
// 0 * 4 + 5 = 5
// 5 && (false + "end") = "0end"
// "start" && "0end" = "0end"

// exp35 = "0end"
// a = -1

// 36
let exp36 = 1 + "value" && (a++ + 2) || (3 + "result") * true && 4;

// 1 + "value" = "1value"
// a++ + 2 = -1 + 2 = 1  (a = 0)
// "1value" && 1 = 1
// Right side skipped

// exp36 = 1
// a = 0

// 37
let exp37 = "hello" && 2 + "test" || (++a + 3) && (true + "value") + 1;

// "hello" → truthy
// 2 + "test" = "2test"
// Right side skipped

// exp37 = "2test"
// a = 0

// 38
let exp38 = 5 * (a-- || "test") && 6 * "result" || 2 + "end";

// a-- = 0 → falsy (use "test")
// "test" → string, 5 * "test" = NaN
// NaN && 6 * "result" = NaN
// 2 + "end" = "2end"
// NaN || "2end" = "2end"

// exp38 = "2end"
// a = -1

// 39
let exp39 = "start" && (false + 1) * 2 || 3 + 4 * "hello" + 5 && 0;

// false + 1 = 1
// 1 * 2 = 2
// "start" && 2 = 2
// Right side skipped

// exp39 = 2
// a = -1

// 40
let exp40 = (false || "test") * 5 || 6 + (a-- && "result") * 4;

// false || "test" = "test"
// "test" * 5 = NaN
// a-- && "result" = -1 && "result" = "result" (a = -2)
// "result" * 4 = NaN
// 6 + NaN = NaN
// NaN || NaN = NaN

// exp40 = NaN
// a = -2


// 41
let exp41 = "start" && (3 + 2) * "test" || 5 || 4 * (false + 1) && "hello";

// 3 + 2 = 5
// 5 * "test" = NaN
// "start" && NaN = NaN
// NaN || 5 = 5

// exp41 = 5
// a = 0

// 42
let exp42 = 1 + 2 * "end" || (false + 3) && "result" * 4 + a--;

// 2 * "end" = NaN
// 1 + NaN = NaN
// false + 3 = 3
// "result" * 4 = NaN
// NaN + a-- = NaN  (a = -1)
// NaN || NaN = NaN

// exp42 = NaN
// a = -1

// 43
let exp43 = (false && a--) || 4 * (3 + 2) && "start" + 5;

// false && a-- = false
// 4 * (3+2) = 20
// 20 && "start" + 5 = "start5"
// false || "start5" = "start5"

// exp43 = "start5"
// a = -1

// 44
let exp44 = 3 + 2 * (true + 5) && "value" + 1 || (++a + 2) + "test";

// true + 5 = 1 + 5 = 6
// 2 * 6 = 12
// 3 + 12 = 15
// 15 && "value" + 1 = "value1"
// Right side skipped

// exp44 = "value1"
// a = -1

// 45
let exp45 = (false || 1) + "test" && 5 + (3 * a--) || "end" + 2;

// false || 1 = 1
// 1 + "test" = "1test"
// 3 * a-- = 3 * -1 = -3  (a = -2)
// 5 + -3 = 2
// "1test" && 2 = 2
// Right side skipped

// exp45 = 2
// a = -2

// 46
let exp46 = (2 * a-- + 4) && "test" || 3 + "hello" && (false + 1) * 5;

// 2 * a-- + 4 = 2 * -2 + 4 = 0  (a = -3)
// 0 && "test" = 0
// 3 + "hello" = "3hello" (truthy)
// false + 1 = 1
// 1 * 5 = 5
// "3hello" && 5 = 5
// 0 || 5 = 5

// exp46 = 5
// a = -3

// 47
let exp47 = 0 + "result" && 6 + (3 + 1) * 2 || (false + a--) * "end";

// 0 + "result" = "0result" (truthy)
// 3 + 1 = 4
// 4 * 2 = 8
// 6 + 8 = 14
// "0result" && 14 = 14
// Right side skipped

// exp47 = 14
// a = -3

// 48
let exp48 = (false || 1) * "test" && 4 || (true + 2) * "hello" + a--;

// false || 1 = 1
// 1 * "test" = NaN
// NaN && 4 = NaN
// true + 2 = 3
// 3 * "hello" = NaN
// NaN + a-- = NaN  (a = -4)
// NaN || NaN = NaN

// exp48 = NaN
// a = -4

// 49
let exp49 = (2 * 3) + "result" && 4 * (a-- + 1) || "start" + 2 + "end";

// 2*3 = 6
// 6 + "result" = "6result"
// a-- + 1 = -4 + 1 = -3  (a = -5)
// 4 * -3 = -12
// "6result" && -12 = -12
// Right side skipped

// exp49 = -12
// a = -5

// 50
let exp50 = 32 && true - ++a && " " || "true";

// ++a = -4 (a = -4)
// true - -4 = 1 - -4 = 5
// 32 && 5 && " " = " "
// Right side skipped

// exp50 = " "
// a = -4

// 51
let exp51 = (5 + 2) * (a-- + 1) || "start" + (++a + "end") * 3;

// a-- + 1 = -4 + 1 = -3  (a = -5)
// 5+2 = 7
// 7 * -3 = -21 → truthy
// Right side skipped

// exp51 = -21
// a = -5

// 52
let exp52 = (++a && 3) * "test" || 4 + "start" * (a-- + "result");

// ++a = -4  (a = -4)
// -4 && 3 = 3
// 3 * "test" = NaN
// 4 + "start" = "4start"
// "4start" * (a-- + "result") = NaN
// NaN || NaN = NaN
// a = -5

// exp52 = NaN
// a = -5


// 53
let exp53 = 3 + "value" * (++a + 1) || (a-- && "start") + "end";

// ++a = 1  (a = 1)
// 1 + 1 = 2
// "value" * 2 = NaN
// 3 + NaN = NaN
// a-- && "start" = 1 && "start" = "start" (a = 0)
// "start" + "end" = "startend"
// NaN || "startend" = "startend"

// exp53 = "startend"
// a = 0

// 54
let exp54 = (a-- + 2) * "result" || (false && 5) * "test" + 4;

// a-- + 2 = 0 + 2 = 2 (a = -1)
// 2 * "result" = NaN
// false && 5 = false
// false * "test" = 0
// 0 + 4 = 4
// NaN || 4 = 4

// exp54 = 4
// a = -1

// 55
let exp55 = "start" + 5 * (a-- + "test") || (false + 2) * "value";

// a-- + "test" = -1 + "test" = "-1test"  (a = -2)
// 5 * "-1test" = NaN
// "start" + NaN = "startNaN"
// "startNaN" → truthy, right side skipped

// exp55 = "startNaN"
// a = -2

// 56
let exp56 = 4 * (a-- + 1) + "test" || (++a + 3) * "start" + 5;

// a-- + 1 = -2 + 1 = -1 (a = -3)
// 4 * -1 = -4
// -4 + "test" = "-4test"
// "-4test" → truthy, right side skipped

// exp56 = "-4test"
// a = -3

// 57
let exp57 = (3 * "test" + 1) || (++a && a--) * "result" || "value";

// 3 * "test" = NaN
// NaN + 1 = NaN
// ++a && a-- = -2 && -2 → -2  (a = -3)
// -2 * "result" = NaN
// NaN || "value" = "value"

// exp57 = "value"
// a = -3

// 58
let exp58 = (a-- + "start") * "result" || (false + 2) + "end" + 3;

// a-- + "start" = -3 + "start" = "-3start"  (a = -4)
// "-3start" * "result" = NaN
// false + 2 = 2
// 2 + "end" + 3 = "2end3"
// NaN || "2end3" = "2end3"

// exp58 = "2end3"
// a = -4

// 59
let exp59 = 5 * (a-- + 3) * "test" || (false && "start") + 2;

// a-- + 3 = -4 + 3 = -1  (a = -5)
// 5 * -1 = -5
// -5 * "test" = NaN
// false && "start" = false
// false + 2 = 2
// NaN || 2 = 2

// exp59 = 2
// a = -5

// 60
let exp60 = (a-- + "value") * "test" + 4 || (false + 2) * "end";

// a-- + "value" = -5 + "value" = "-5value" (a = -6)
// "-5value" * "test" = NaN
// NaN + 4 = NaN
// false + 2 = 2
// 2 * "end" = NaN
// NaN || NaN = NaN

// exp60 = NaN
// a = -6

// 61
let exp61 = 3 + (++a + "result") || (a-- + 2) * "test" + 5;

// ++a = -5  (a = -5)
// -5 + "result" = "-5result"
// 3 + "-5result" = "3-5result"
// "3-5result" → truthy, right side skipped

// exp61 = "3-5result"
// a = -5

// 62
let exp62 = "start" + (a-- + "test") * 3 || (false && 4) * "end" + 5;

// a-- + "test" = -5 + "test" = "-5test" (a = -6)
// "-5test" * 3 = NaN
// "start" + NaN = "startNaN"
// "startNaN" → truthy, right side skipped

// exp62 = "startNaN"
// a = -6

// 63
let exp63 = (++a + 2) * "test" || "value" + (a-- + 3) * "result";

// ++a = -5  (a = -5)
// -5 + 2 = -3
// -3 * "test" = NaN
// a-- + 3 = -5 + 3 = -2  (a = -6)
// "value" + -2 * "result" = "valueNaN"
// NaN → fallback to "valueNaN"

// exp63 = "valueNaN"
// a = -6

// 64
let exp64 = 5 * "end" + (a-- + 1) * "test" || "start" + (false && "result");

// 5 * "end" = NaN
// a-- + 1 = -6 + 1 = -5  (a = -7)
// -5 * "test" = NaN
// NaN + NaN = NaN
// "start" + (false && "result") = "start"
// NaN || "start" = "start"

// exp64 = "start"
// a = -7


// 65
let exp65 = "value" + 3 * (a-- + "test") || (false + 1) * "end";

// a-- + "test" = 0 + "test" = "0test" (a = -1)
// 3 * "0test" = NaN
// "value" + NaN = "valueNaN"
// "valueNaN" → truthy, right side skipped

// exp65 = "valueNaN"
// a = -1

// 66
let exp66 = (++a + "test") * 2 || (a-- + 1) * "start" + "result";

// ++a = 0  (a = 0)
// 0 + "test" = "0test"
// "0test" * 2 = NaN
// a-- + 1 = 0 + 1 = 1 (a = -1)
// 1 * "start" = NaN
// NaN + "result" = "NaNresult"
// NaN || "NaNresult" = "NaNresult"

// exp66 = "NaNresult"
// a = -1

// 67
let exp67 = "start" + (a-- + 3) * "end" || (++a + "test") * 5;

// a-- + 3 = -1 + 3 = 2 (a = -2)
// 2 * "end" = NaN
// "start" + NaN = "startNaN"
// "startNaN" → truthy, right side skipped

// exp67 = "startNaN"
// a = -2

// 68
let exp68 = 2 * (a-- + 1) + "result" || (false && "start") * 3;

// a-- + 1 = -2 + 1 = -1 (a = -3)
// 2 * -1 = -2
// -2 + "result" = "-2result"
// "-2result" → truthy, right side skipped

// exp68 = "-2result"
// a = -3

// 69
let exp69 = 4 + (a-- + "test") * 5 || (false + 2) * "start";

// a-- + "test" = -3 + "test" = "-3test" (a = -4)
// "-3test" * 5 = NaN
// 4 + NaN = NaN
// false + 2 = 2
// 2 * "start" = NaN
// NaN || NaN = NaN

// exp69 = NaN
// a = -4

// 70
let exp70 = (a-- + 2) * "result" || (false && "end") + 3;

// a-- + 2 = -4 + 2 = -2 (a = -5)
// -2 * "result" = NaN
// false && "end" = false
// false + 3 = 3
// NaN || 3 = 3

// exp70 = 3
// a = -5

// 71
let exp71 = "test" + 2 * (a-- + 3) || (false && "start") + 4;

// a-- + 3 = -5 + 3 = -2 (a = -6)
// 2 * -2 = -4
// "test" + -4 = "test-4"
// "test-4" → truthy, right side skipped

// exp71 = "test-4"
// a = -6

// 72
let exp72 = 3 * (a-- + "value") || (false + 2) * "test";

// a-- + "value" = -6 + "value" = "-6value" (a = -7)
// 3 * "-6value" = NaN
// false + 2 = 2
// 2 * "test" = NaN
// NaN || NaN = NaN

// exp72 = NaN
// a = -7

// 73
let exp73 = (a-- + "test") * 4 || (false + 1) * "result" + "start";

// a-- + "test" = -7 + "test" = "-7test" (a = -8)
// "-7test" * 4 = NaN
// false + 1 = 1
// 1 * "result" = NaN
// NaN + "start" = "NaNstart"
// NaN || "NaNstart" = "NaNstart"

// exp73 = "NaNstart"
// a = -8

// 74
let exp74 = (++a + 5) * "end" || (a-- + 2) * "result" + "start";

// ++a = -7  (a = -7)
// -7 + 5 = -2
// -2 * "end" = NaN
// a-- + 2 = -7 + 2 = -5  (a = -8)
// -5 * "result" = NaN
// NaN + "start" = "NaNstart"
// NaN || "NaNstart" = "NaNstart"

// exp74 = "NaNstart"
// a = -8

// 75
let exp75 = (3 * "test") + (a-- + "start") || (false + 1) * "result";

// 3 * "test" = NaN
// a-- + "start" = -8 + "start" = "-8start" (a = -9)
// NaN + "-8start" = NaN
// false + 1 = 1
// 1 * "result" = NaN
// NaN || NaN = NaN

// exp75 = NaN
// a = -9
