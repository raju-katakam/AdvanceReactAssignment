import React from 'react'

function VotingEligibility() {
    const age = 20;
  return (
    <div>
      {age >= 18 ? (
        <h2>You are eligible to vote</h2>
      ) : (
        <h2>You are not eligible to vote.</h2>
      )}
    </div>
  )
}

export default VotingEligibility
