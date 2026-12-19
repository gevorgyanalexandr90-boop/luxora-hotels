// Generates an .ics calendar file for a reservation so guests can add it to their calendar.
const icsDate = (iso) => iso.replaceAll('-', '');

export const downloadICS = (booking) => {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//LUXORA Hotels//Demo//EN',
    'BEGIN:VEVENT',
    `UID:${booking.id}@luxora-hotels.example`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `DTSTART;VALUE=DATE:${icsDate(booking.checkIn)}`,
    `DTEND;VALUE=DATE:${icsDate(booking.checkOut)}`,
    `SUMMARY:Stay at ${booking.hotelName}`,
    `LOCATION:${booking.hotelAddress.replace(/,/g, '\\,')}`,
    `DESCRIPTION:LUXORA demo reservation ${booking.id} — ${booking.roomName}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `luxora-${booking.id}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
};
