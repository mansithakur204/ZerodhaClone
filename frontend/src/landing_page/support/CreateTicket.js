import React from "react";
import topics from "./topics";

function CreateTicket({ search, onTopic }) {
  const query = search.trim().toLowerCase();

  const visible = topics
    .map((topic) => ({
      ...topic,
      items: topic.items.filter((item) =>
        `${topic.title} ${item}`.toLowerCase().includes(query)
      ),
    }))
    .filter((topic) => topic.items.length > 0);

  return (
    <div className="container">
      <div className="row p-md-5 mt-5 mb-5">
        <h1 className="fs-2">To create a ticket, select a relevant topic</h1>

        {visible.length === 0 && (
          <p className="text-muted mt-4">No topic matches "{search}". Try another word.</p>
        )}

        {visible.map((topic) => (
          <div className="col-12 col-md-4 p-4 p-lg-5 mt-2 mb-2" key={topic.title}>
            <h4>
              <i aria-hidden="true" className={topic.icon}></i> {topic.title}
            </h4>
            <br />
            {topic.items.map((item) => (
              <button className="topic-link" key={item} onClick={() => onTopic(item)}>
                {item}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CreateTicket;
