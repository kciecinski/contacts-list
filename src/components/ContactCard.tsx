import { memo, KeyboardEvent, forwardRef } from "react";
import type { Contact } from "../api";

type ContactCardProps = {
  contact: Contact;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
};


// Memoized component to prevent unnecessary re-renders
const ContactCard = memo(
  forwardRef<HTMLDivElement, ContactCardProps>(function ContactCard(
    { contact, isSelected, onToggleSelect },
    ref
  ) {
    const handleClick = () => {
      onToggleSelect(contact.id);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
      // Toggle selection on Enter or Space key
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onToggleSelect(contact.id);
      }
      // Arrow keys are handled by the parent ContactList component
    };

    // Get the first letter of the name for the avatar
    const avatarLetters = contact.firstNameLastName
      .split(" ")
      .map((name) => name.charAt(0).toUpperCase())
      .join("");

    return (
      <div
        ref={ref}
        role="button"
        tabIndex={0}
        aria-pressed={isSelected}
        aria-label={`${contact.firstNameLastName}, ${contact.jobTitle}. ${isSelected ? "Selected" : "Not selected"}. Press Enter or Space to ${isSelected ? "deselect" : "select"}. Use arrow keys to navigate.`}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className={`
          flex flex-row items-center p-4 gap-4
          shadow-card bg-bg-card cursor-pointer my-2.5
          transition-all duration-default hover:shadow-card-hover
          focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2
          ${isSelected 
            ? "ring-2 ring-ring-selected ring-offset-2" 
            : "hover:ring-2 hover:ring-ring-hover"
          }
        `}
      >
        {/* Avatar */}
        <div 
          className="flex-shrink-0 w-8 h-8 rounded-full bg-accent flex items-center justify-center self-start mt-2"
          aria-hidden="true"
        >
          <span className="text-white text-sm font-bold">{avatarLetters}</span>
        </div>

        {/* Contact info */}
        <div className="flex flex-col justify-center min-w-0 flex-1">
          <div className="text-text-primary text-2xl font-bold truncate">
            {contact.firstNameLastName}
          </div>
          <div className="text-primary text-xl truncate">
            {contact.jobTitle}
          </div>
          <div className="text-text-secondary text-sm leading-7 truncate">
            {contact.emailAddress}
          </div>
        </div>
      </div>
    );
  })
);

export default ContactCard;
