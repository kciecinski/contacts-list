import { useCallback, useMemo, useState } from "react";
import type { Contact } from "../api";

export function useSelectedContacts(contacts: Contact[]) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const toggleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const isSelected = useCallback(
    (id: string) => selectedIds.has(id),
    [selectedIds]
  );

  // Separate selected and unselected contacts
  const { selectedContacts, unselectedContacts } = useMemo(() => {
    const selected: Contact[] = [];
    const unselected: Contact[] = [];

    contacts.forEach((contact) => {
      if (selectedIds.has(contact.id)) {
        selected.push(contact);
      } else {
        unselected.push(contact);
      }
    });

    return { selectedContacts: selected, unselectedContacts: unselected };
  }, [contacts, selectedIds]);

  // Combine: selected first, then unselected
  const sortedContacts = useMemo(() => {
    return [...selectedContacts, ...unselectedContacts];
  }, [selectedContacts, unselectedContacts]);

  return {
    selectedIds,
    selectedCount: selectedIds.size,
    toggleSelect,
    isSelected,
    sortedContacts,
    selectedContacts,
    unselectedContacts,
  };
}
