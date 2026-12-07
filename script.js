
const suspects = {
    arjun: {
        name: "Arjun Rao",
        text: "Project Lead. Arjun claims that he left the laboratory at 6:20 PM to attend a meeting."
    },

    maya: {
        name: "Maya Sharma",
        text: "Research Assistant. Maya claims that she was working in the library during the incident."
    },

    rohan: {
        name: "Rohan Mehta",
        text: "Laboratory Assistant. Rohan claims that he left the laboratory before the prototype disappeared."
    },

    nisha: {
        name: "Nisha Patel",
        text: "Security Intern. Nisha claims that she was monitoring the security cameras."
    }
};

const evidence = {
    1: {
        title: "📹 CCTV Footage",
        text: "The CCTV footage shows suspicious activity near the laboratory entrance."
    },

    2: {
        title: "💳 Electronic Access Log",
        text: "The access log records the entry and exit details of people who entered the laboratory."
    },

    3: {
        title: "💬 Recovered Messages",
        text: "Recovered messages reveal a conversation related to the missing prototype."
    },

    4: {
        title: "📝 Laboratory Notes",
        text: "Laboratory notes contain important information about the prototype."
    }
};

const startBtn = document.getElementById("startBtn");
const verdictBtn = document.getElementById("verdictBtn");
const modal = document.getElementById("modal");
const closeModalBtn = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const result = document.getElementById("result");

function showModal(title, text) {
    modalTitle.textContent = title;
    modalText.textContent = text;
    modal.style.display = "flex";
}

function displayDetails(data, titleKey) {
    if (!data) {
        return;
    }

    showModal(data[titleKey], data.text);
}

function showSuspect(id) {
    displayDetails(suspects[id], "name");
}

function inspectEvidence(id) {
    displayDetails(evidence[id], "title");
}

if (startBtn) {
    startBtn.addEventListener("click", () => {
        document.getElementById("suspects")
            .scrollIntoView({ behavior: "smooth" });
    });
}

document.querySelectorAll("[data-suspect]").forEach(button => {
    button.addEventListener("click", () => {
        showSuspect(button.dataset.suspect);
    });
});

document.querySelectorAll("[data-evidence]").forEach(card => {
    card.addEventListener("click", () => {
        inspectEvidence(card.dataset.evidence);
    });
});

if (closeModalBtn) {
    closeModalBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });
}

if (modal) {
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal) {
        modal.style.display = "none";
    }
});

if (verdictBtn) {
    verdictBtn.addEventListener("click", () => {
        const choice = document.querySelector(
            'input[name="suspectChoice"]:checked'
        );

        if (!choice) {
            result.textContent = "Please select a suspect first.";
            return;
        }

        if (choice.value === "rohan") {
            result.textContent =
                "Correct! Rohan is the person responsible for the missing prototype.";
        } else {
            result.textContent =
                "Incorrect! Review the evidence and try again.";
        }
    });
}
