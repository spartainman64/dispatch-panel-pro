import * as React from "react";

export type TenOneKind = "alpha" | "bravo" | "staff";

export const TENONE_OPTIONS: { kind: TenOneKind; label: string }[] = [
  { kind: "alpha", label: "Alpha (A)" },
  { kind: "bravo", label: "Bravo (B)" },
  { kind: "staff", label: "Staff 10-1" },
];

/** A 10-1 channel name, followed by an amber "(In Use)" when someone is already in it. */
export const TenOneLabel = (props: { label: string; inUse: boolean }) => (
  <>
    {props.label}
    {props.inUse && (
      <span style={{ color: "#f59e0b", fontWeight: 700, marginLeft: 8, fontSize: "0.8em" }}>(In Use)</span>
    )}
  </>
);
