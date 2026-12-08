export function downloadEngagementCalendarInvite() {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Gasser and Habiba//Engagement Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:gasser-habiba-engagement-20261226@invitation',
    'DTSTAMP:20261201T120000Z',
    'DTSTART:20261226T190000',
    'DTEND:20261226T233000',
    'SUMMARY:Gasser & Habiba — Engagement Celebration',
    'DESCRIPTION:Together with our families, Gasser & Habiba invite you to celebrate their engagement. Two Hearts, One Beautiful Story. Directions: https://maps.google.com/?q=30.036446,31.251518',
    'LOCATION:https://maps.google.com/?q=30.036446,31.251518',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Gasser-Habiba-Engagement-26-Dec-2026.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
