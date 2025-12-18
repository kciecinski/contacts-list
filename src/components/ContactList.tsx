import { useRef, useCallback, KeyboardEvent } from "react";
import type { Contact } from "../api";
import ContactCard from "./ContactCard";

type ContactListProps = {
  contacts: Contact[];
  isSelected: (id: string) => boolean;
  onToggleSelect: (id: string) => void;
};

function ContactList({ contacts, isSelected, onToggleSelect }: ContactListProps) {
  const listRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      const { key } = event;
      
      if (key !== "ArrowUp" && key !== "ArrowDown") {
        return;
      }

      event.preventDefault();
      
      const focusableElements = listRef.current?.querySelectorAll<HTMLElement>(
        '[role="button"][tabindex="0"]'
      );
      
      if (!focusableElements || focusableElements.length === 0) {
        return;
      }

      const currentIndex = Array.from(focusableElements).findIndex(
        (el) => el === document.activeElement
      );

      let nextIndex: number;
      
      if (key === "ArrowDown") {
        nextIndex = currentIndex < focusableElements.length - 1 
          ? currentIndex + 1 
          : 0; // Wrap to first
      } else {
        nextIndex = currentIndex > 0 
          ? currentIndex - 1 
          : focusableElements.length - 1; // Wrap to last
      }

      focusableElements[nextIndex]?.focus();
    },
    []
  );

  return (
    <div
      ref={listRef}
      role="listbox"
      aria-label="Contact list"
      onKeyDown={handleKeyDown}
    >
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id}
          contact={contact}
          isSelected={isSelected(contact.id)}
          onToggleSelect={onToggleSelect}
        />
      ))}
    </div>
  );
}

export default ContactList;
