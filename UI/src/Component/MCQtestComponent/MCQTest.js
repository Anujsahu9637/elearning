import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const apiurlcourse = "http://localhost:5000/course/"; // adjust if needed

function MCQTest() {
  const { id } = useParams();

  const [questions, setQuestions] = useState([]);
  const [responses, setResponses] = useState({});
  const [score, setScore] = useState(null);

  // 🔹 Fetch questions
  useEffect(() => {
    axios
      .get(apiurlcourse + "gettest5?_id=" + id)
      .then((res) => {
        setQuestions(res.data);
      })
      .catch((e) => console.log(e));
  }, [id]);

  // 🔹 Handle option select
  const handleChange = (qId, option) => {
    setResponses((prev) => ({
      ...prev,
      [qId]: option,
    }));
  };

  // 🔹 Submit test
  const handleSubmit = (e) => {
    e.preventDefault();

    let total = 0;

    questions.forEach((q) => {
      const qId = q._id.toString(); // ✅ important fix

      if (responses[qId] === q.answer) {
        total++;
      }
    });

    setScore(total);
  };

  const allAnswered =
    questions.length > 0 &&
    Object.keys(responses).length === questions.length;

  return (
    <div style={{ width: "60%", margin: "auto", fontFamily: "Arial" }}>
      <h2 style={{ textAlign: "center" }}>MCQ Test</h2>

      <form onSubmit={handleSubmit}>
        {questions.map((q, index) => {
          const qId = q._id.toString(); // ✅ important

          return (
            <div
              key={qId}
              style={{
                background: "#f4f4f4",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "8px",
              }}
            >
              <h4>
                {index + 1}. {q.question}
              </h4>

              {[q.option1, q.option2, q.option3, q.option4].map(
                (opt, i) => (
                  <label key={i} style={{ display: "block", margin: "8px 0" }}>
                    <input
                      type="radio"
                      name={`question-${qId}`}
                      value={opt}
                      checked={responses[qId] === opt}
                      onChange={() => handleChange(qId, opt)}
                    />
                    {" "}{opt}
                  </label>
                )
              )}

              {/* ✅ Show correct answer after submit */}
              {score !== null && (
                <p
                  style={{
                    color:
                      responses[qId] === q.answer ? "green" : "red",
                    fontWeight: "bold",
                  }}
                >
                  Correct Answer: {q.answer}
                </p>
              )}
            </div>
          );
        })}

        <button
          type="submit"
          disabled={!allAnswered}
          style={{
            display: "block",
            margin: "20px auto",
            padding: "10px 20px",
            background: allAnswered ? "green" : "gray",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: allAnswered ? "pointer" : "not-allowed",
          }}
        >
          Submit
        </button>
      </form>

      {/*  Score Display */}
      {score !== null && (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <h3>
            Your Score: {score} / {questions.length}
          </h3>
        </div>
      )}
    </div>
  );
}

export default MCQTest;