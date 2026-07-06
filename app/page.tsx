"use client";

import { useEffect, useState } from "react";

type Person = {
  id: number;
  name: string;
};

export default function Home() {
  const [people, setPeople] = useState<Person[]>([]);

  async function loadPeople() {
    const response = await fetch("/api/people");

    const data = await response.json();

    setPeople(data);
  }

  useEffect(() => {
    loadPeople();
  }, []);

  return (
    <main>
      <h1>Люди из API</h1>

      {people.map((person) => (
        <p key={person.id}>
          {person.id}: {person.name}
        </p>
      ))}
    </main>
  );
}