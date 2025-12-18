import mockData from "./mockData.json";

export type Contact = {
  id: string;
  jobTitle: string;
  emailAddress: string;
  firstNameLastName: string;
};

const size = 10;

function delay(time: number): Promise<void> {
  return new Promise((resolve) => setTimeout(() => resolve(), time));
}

export type FetchContactsResponse = {
  contacts: Contact[];
  nextCursor: number | null;
  hasMore: boolean;
};

export async function fetchContacts(cursor: number = 0): Promise<FetchContactsResponse> {
  await delay(1000);
  
  if (Math.random() > 0.7) {
    throw new Error("Something went wrong");
  }
  
  const start = cursor * size;
  const end = start + size;
  const contacts = mockData.slice(start, end) as Contact[];
  const hasMore = end < mockData.length;
  
  return {
    contacts,
    nextCursor: hasMore ? cursor + 1 : null,
    hasMore,
  };
}
