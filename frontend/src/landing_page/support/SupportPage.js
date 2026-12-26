import React, { useState } from "react";
import Hero from "./Hero";
import CreateTicket from "./CreateTicket";
import TicketForm from "./TicketForm";
import TrackTickets from "./TrackTickets";

function SupportPage() {
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState(null);
  const [isTracking, setIsTracking] = useState(false);

  const openTopic = (name) => {
    setIsTracking(false);
    setTopic(name);
  };

  return (
    <>
      <Hero
        search={search}
        onSearch={setSearch}
        onTopic={openTopic}
        onTrack={() => {
          setTopic(null);
          setIsTracking(true);
        }}
      />
      {topic && <TicketForm key={topic} topic={topic} onClose={() => setTopic(null)} />}
      {isTracking && <TrackTickets onClose={() => setIsTracking(false)} />}
      <CreateTicket search={search} onTopic={openTopic} />
    </>
  );
}

export default SupportPage;
