/* The website has no server. A form writes an email, and the visitor sends it
   from their own email app, so the website never holds their details. */

export const CONTACT_EMAIL = "info@arinsaaiminds.com";
export const CONTACT_PHONE = "+91 9123745946";

const EMAIL = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/;

/* fields: { name: { required, max, type } } → { name: "message" } */
export function findErrors(fields, values) {
  const errors = {};
  for (const [name, { required, max, type }] of Object.entries(fields)) {
    const value = values[name].trim();
    if (!value) {
      if (required) errors[name] = "Please complete this field";
    } else if (value.length > max) errors[name] = `Please use up to ${max.toLocaleString("en")} characters`;
    else if (type === "email" && (!EMAIL.test(value) || value.includes(".."))) errors[name] = "Please enter a valid email address, such as name@company.com";
    else if (type === "tel" && value.replace(/\D/g, "").length < 6) errors[name] = "Please enter a valid phone number, or leave it empty";
    else if (type === "person" && /:\/\/|www\./i.test(value)) errors[name] = "Please enter your name without a web address";
  }
  return errors;
}

/* Longer links are cut or ignored by some email apps. */
const LONGEST_LINK = 1_900;

/* rows: [["Name", "Asha Rao"], ...]. Empty answers are left out. */
export function writeEmail({ subject, rows, message }) {
  const details = rows.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join("\n");
  const body = `${details}\n\n${message}`;
  const link = (text) => {
    const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text.replace(/\r?\n/g, "\r\n"))}`;
    return {
      app: `mailto:${CONTACT_EMAIL}?${query}`,
      gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${query.slice("subject=".length)}`,
    };
  };
  const full = link(body);
  const fits = full.gmail.length <= LONGEST_LINK;
  return { subject, body, fits, links: fits ? full : link("") };
}
