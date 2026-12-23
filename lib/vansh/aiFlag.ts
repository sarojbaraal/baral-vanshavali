// Kill switch for every feature that sends family data to an outside AI service (audit finding SEC-01).
// It stays false until each person's consent, a provider that does not train on the text and a preview guard are in place.
export const AI_TEXT_ENABLED = false;

export const AI_OFF_MSG = "AI सुविधा बन्द छ — परिवारको विवरण बाहिरी सेवामा पठाइँदैन।";
