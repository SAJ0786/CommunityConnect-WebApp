import React, { useState } from 'react';
import { ATTENDANCE_ENABLED } from '../attendance/attendanceService.mjs';
import { ATTENDANCE_CHOICES, attendanceClosed } from '../attendance/attendanceModel.mjs';
import useEventAttendance from '../attendance/useEventAttendance.js';
import './EventAttendance.css';

export default function EventAttendance({ event, expanded = false, profile }) {
  const attendance = useEventAttendance(event, expanded, profile);
  const [problem, setProblem] = useState('');
  if (!ATTENDANCE_ENABLED) return null;
  const selected = ATTENDANCE_CHOICES.find(choice => choice.value === attendance.response);
  const disabled = attendanceClosed(event) || attendance.detail?.result?.canRespond === false;
  const totals = attendance.detail?.result?.totals;
  const choose = async click => {
    click.stopPropagation();
    setProblem('');
    try { await attendance.respond(click.target.value === 'clear' ? null : click.target.value); }
    catch (error) { setProblem(error.message || 'Could not save your response.'); }
  };
  return <div className="event-attendance" onClick={click => click.stopPropagation()}>
    <select aria-label="Your attendance response" value={selected?.value || ''} onChange={choose}
      disabled={attendance.busy || attendance.loading || disabled}>
      <option value="" disabled>{attendance.loading ? 'Loading response…' : '👍 Respond'}</option>
      {ATTENDANCE_CHOICES.map(choice => <option key={choice.value} value={choice.value}>{choice.icon} {choice.label}</option>)}
      <option value="clear">Clear response</option>
    </select>
    {expanded && selected && <small>Your response · {selected.icon} {selected.label}</small>}
    {totals && <div className="event-attendance-totals" aria-label="Attendance response totals">
      {ATTENDANCE_CHOICES.map(choice => <span key={choice.value}>{choice.icon} {choice.label} · {totals[choice.value]}</span>)}
      <button type="button" onClick={attendance.refresh}>Refresh totals</button>
    </div>}
    {expanded && attendance.detail?.loading && <small>Loading attendance…</small>}
    {attendance.response === 'going' && event.registrationOnly && !event.isRegistered && <small>Complete event registration to reserve your places.</small>}
    {(problem || attendance.error || attendance.detail?.error) && <div role="alert">
      <small>{problem || attendance.error || attendance.detail?.error}</small>
      <button type="button" onClick={() => { setProblem(''); void attendance.reload(); }}>Reload response</button>
    </div>}
  </div>;
}
