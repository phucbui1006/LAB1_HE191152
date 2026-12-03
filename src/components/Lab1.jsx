import React from "react";

function Lab1({ studentProfile, friends }) {
      return (
            <div style={{  display: "flex", justifyContent: "center" }}>
                  <div style={{ padding: "20px", width: "450px", border: "1px solid", borderRadius: "10px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <img
                              src={studentProfile.avatar}
                              alt="avatar"
                              style={{ width: "60px", height: "60px", borderRadius: "50%" }}
                        />
                        <div>
                              <h2 style={{ margin: 0 }}>{studentProfile.fullName}</h2>
                              <div>Student Profile Card</div>
                              <div> Student ID: {studentProfile.studentId}</div>
                        </div>
                  </div>

                  <div style={{ marginTop: "20px" }}>
                        <div style={{ marginBottom: "20px" }}><strong>Information</strong></div>
                        <div>{studentProfile.fullName}({studentProfile.studentId}) -- class {studentProfile.className} subject {studentProfile.subject}</div>
                        <div><strong>Subject:</strong> {studentProfile.subject}</div>
                        <div><strong>Class:</strong> {studentProfile.className}</div>
                  </div>

                  <div style={{ marginTop: "20px" }}>
                        <h3>Hobbies</h3>
                        <div style={{ display: "flex", gap: "8px" }}>
                              {studentProfile.hobbies.map((hobby) => (
                                    <span
                                          key={hobby}
                                          style={{ padding: "4px 10px", backgroundColor: "#e3d8d8", borderRadius: "12px" }}
                                    >
                                          {hobby}
                                    </span>
                              ))}
                        </div>
                  </div>

                  <div styles={{ marginTop: "20px" }}>
                        <h3></h3>
                        <div style={{ marginBottom: "20px" }}>Total Friends: {friends.filter((c) => c.isFollowing).length}</div>
                        {friends.map((friend) => (
                              <div
                                    key={friend.id}
                                    style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}
                              >
                                    <span>{friend.name} - {friend.age} - {friend.age == "20" ? "ban tot":"ban deu"}</span>
                                    <button
                                          style={{
                                                padding: "4px 12px",
                                                borderRadius: "4px",
                                                color: "white",
                                                backgroundColor: friend.isFollowing ? "gray" : "blue",
                                          }}
                                    >
                                          {friend.isFollowing ? "Following" : "Follow"}
                                    </button>
                              </div>
                        ))}
                  </div>
                  </div>
            </div>
      );
}

export default Lab1;
