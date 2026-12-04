import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ThumbsUp, CircleHelp, ThumbsDown, CircleX, Check, CircleAlert } from 'lucide-react';
import { ATTENDANCE_ENABLED } from '../attendance/attendanceService.mjs';
import { ATTENDANCE_CHOICES, attendanceClosed } from '../attendance/attendanceModel.mjs';
import useEventAttendance from '../attendance/useEventAttendance.js';
import './EventAttendance.css';
const icons = { going: ThumbsUp, unsure: CircleHelp, notGoing: ThumbsDown };

export default function EventAttendance({ event, expanded = false, profile }) {
  const attendance = useEventAttendance(event, expanded, profile);
  const trigger = useRef(null), menu = useRef(null);
  const [open, setOpen] = useState(false), [anchor, setAnchor] = useState({ left: 12, top: 80 });
  const [problem, setProblem] = useState('');
  const close = () => { setOpen(false); trigger.current?.focus(); };
  useEffect(() => {
    if (!open) return undefined;
    menu.current?.querySelector('[role="menuitemradio"]')?.focus();
    const outside = click => { if (!menu.current?.contains(click.target) && !trigger.current?.contains(click.target)) setOpen(false); };
    const keydown = click => { if (click.key === 'Escape') { click.preventDefault(); click.stopPropagation(); close(); } };
    const dismiss = click => { if (click?.type === 'scroll' && menu.current?.contains(click.target)) return; setOpen(false); };
    document.addEventListener('pointerdown', outside); document.addEventListener('keydown', keydown);
    window.addEventListener('resize', dismiss); window.addEventListener('scroll', dismiss, true);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', keydown); window.removeEventListener('resize', dismiss); window.removeEventListener('scroll', dismiss, true); };
  }, [open]);
  if (!ATTENDANCE_ENABLED) return null;
  const selected = ATTENDANCE_CHOICES.find(choice => choice.value === attendance.response);
  const unavailable = attendanceClosed(event) || attendance.detail?.result?.canRespond === false;
  const totals = expanded ? attendance.detail?.result?.totals : null;
  const error = problem || attendance.error || attendance.detail?.error;
  const Icon = error ? CircleAlert : icons[selected?.value] || ThumbsUp;
  const show = click => {
    click.stopPropagation();
    if (open) { close(); return; }
    const box = trigger.current.getBoundingClientRect();
    setAnchor({ left: Math.max(12, Math.min(box.left, window.innerWidth - 252)), top: Math.max(12, Math.min(box.bottom + 6, window.innerHeight - 350)) });
    setOpen(true);
  };
  const choose = async value => {
    setProblem('');
    try { await attendance.respond(value); if (!(value === 'going' && event.registrationOnly && !event.isRegistered)) close(); }
    catch (failure) { setProblem(failure.message || 'Could not save your response.'); }
  };
  const navigate = click => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(click.key)) return;
    click.preventDefault();
    const items = [...menu.current.querySelectorAll('button:not(:disabled)')];
    const current = items.indexOf(document.activeElement);
    const index = click.key === 'Home' ? 0 : click.key === 'End' ? items.length - 1 : (current + (click.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
    items[index]?.focus();
  };
  return <div className={`event-attendance ${expanded ? totals ? 'event-attendance--summary' : 'event-attendance--expanded' : 'event-attendance--docked'}`} onClick={click => click.stopPropagation()}>
    {totals && ATTENDANCE_CHOICES.map(choice => { const StatusIcon = icons[choice.value]; return <span className={`event-attendance-stat event-attendance-${choice.value}`} key={choice.value} aria-label={`${choice.label}: ${totals[choice.value]} responses`}>
      <StatusIcon size={22} aria-hidden="true" /><strong>{totals[choice.value]}</strong>
    </span>; })}
    <button type="button" ref={trigger} className={`event-attendance-trigger event-attendance-${selected?.value || 'none'}`}
      aria-label={`Your attendance response: ${selected?.label || 'not selected'}`} aria-haspopup="menu" aria-expanded={open} aria-busy={attendance.busy}
      disabled={unavailable || attendance.busy} onClick={show}>
      <Icon size={expanded ? 24 : 19} aria-hidden="true" /><span>{totals ? 'Your response' : selected?.label || 'Respond'}</span>
    </button>
    {open && createPortal(<div ref={menu} className="event-attendance-menu" style={anchor} role="menu" aria-label="Your response" onClick={click => click.stopPropagation()} onKeyDown={navigate}>
      <div className="event-attendance-menu-title">Your response</div>
      {ATTENDANCE_CHOICES.map(choice => { const ChoiceIcon = icons[choice.value]; return <button type="button" role="menuitemradio" key={choice.value} aria-checked={attendance.response === choice.value}
        disabled={unavailable || attendance.busy || attendance.loading || Boolean(attendance.error)} onClick={() => choose(choice.value)}>
        <ChoiceIcon size={23} className={`event-attendance-${choice.value}`} aria-hidden="true" /><span>{choice.label}</span>{attendance.response === choice.value && <Check size={20} aria-hidden="true" />}
      </button>; })}
      <button type="button" role="menuitem" disabled={unavailable || attendance.busy || attendance.loading} onClick={() => choose(null)}><CircleX size={23} aria-hidden="true" /><span>Clear response</span></button>
      {attendance.loading && <p>Loading your response…</p>}
      {attendance.response === 'going' && event.registrationOnly && !event.isRegistered && <p>Complete event registration to reserve your places.</p>}
      {error && <><p role="alert">{error}</p><button type="button" role="menuitem" onClick={() => { setProblem(''); void attendance.reload(); }}>Reload response</button></>}
      {totals && <button type="button" role="menuitem" onClick={attendance.refresh}>Refresh totals</button>}
      <button type="button" role="menuitem" onClick={close}>Close</button>
    </div>, document.body)}
  </div>;
}
