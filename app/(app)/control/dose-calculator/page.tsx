import { redirect } from 'next/navigation';

// The calculator moved to the Dosing page. Old links and bookmarks land there.
export default function OldDoseCalculator() {
  redirect('/dosing/calculator');
}
