/** Compile-time helpers for checking that two id lists stay in sync. */
export type Equals<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
export type Assert<T extends true> = T;
