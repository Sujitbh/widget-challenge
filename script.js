// Mock assignment data
const mockAssignments = [
    {
      id: "1",
      title: "React Components Lab",
      course: "CS 3240 - Advanced Software Development",
      platform: "Canvas",
      dueDate: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
      completed: false,
      type: "assignment",
      description: "Build three React components with proper TypeScript typing",
    },
    {
      id: "2",
      title: "Database Design Quiz",
      course: "CS 4750 - Database Systems",
      platform: "Blackboard",
      dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // 1 day from now
      completed: false,
      type: "quiz",
    },
    {
      id: "3",
      title: "Marketing Strategy Discussion",
      course: "COMM 3020 - Digital Marketing",
      platform: "Google Classroom",
      dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
      completed: true,
      type: "discussion",
    },
    {
      id: "4",
      title: "Final Project Proposal",
      course: "CS 4980 - Capstone",
      platform: "Canvas",
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
      completed: false,
      type: "project",
      description: "Submit 3-page proposal with timeline and technical requirements",
    },
    {
      id: "5",
      title: "Calculus Problem Set 8",
      course: "MATH 2310 - Calculus III",
      platform: "Moodle",
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
      completed: false,
      type: "assignment",
    },
    {
      id: "6",
      title: "Ethics Case Study",
      course: "PHIL 2800 - Engineering Ethics",
      platform: "Blackboard",
      dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
      completed: false,
      type: "assignment",
    },
  ]
  
  // Application state
  let assignments = [...mockAssignments]
  let currentFilter = "all"
  
  // Utility functions
  function getUrgencyLevel(dueDate) {
    const now = new Date()
    const timeDiff = dueDate.getTime() - now.getTime()
    const hoursDiff = timeDiff / (1000 * 60 * 60)
  
    if (hoursDiff < 0) return "overdue"
    if (hoursDiff < 24) return "urgent"
    if (hoursDiff < 72) return "soon"
    return "upcoming"
  }
  
  function formatTimeRemaining(dueDate) {
    const now = new Date()
    const timeDiff = dueDate.getTime() - now.getTime()
    const hoursDiff = timeDiff / (1000 * 60 * 60)
  
    if (hoursDiff < 0) return "Overdue"
    if (hoursDiff < 1) return `${Math.round(hoursDiff * 60)} minutes`
    if (hoursDiff < 24) return `${Math.round(hoursDiff)} hours`
    return `${Math.round(hoursDiff / 24)} days`
  }
  
  function getPlatformClass(platform) {
    const platformMap = {
      Canvas: "platform-canvas",
      Blackboard: "platform-blackboard",
      "Google Classroom": "platform-google-classroom",
      Moodle: "platform-moodle",
    }
    return platformMap[platform] || "platform-canvas"
  }
  
  function getUrgencyClass(urgency, completed) {
    if (completed) return "urgency-completed"
  
    const urgencyMap = {
      overdue: "urgency-overdue",
      urgent: "urgency-urgent",
      soon: "urgency-soon",
      upcoming: "urgency-upcoming",
    }
    return urgencyMap[urgency] || "urgency-upcoming"
  }
  
  // Stats calculation
  function calculateStats() {
    const total = assignments.length
    const completed = assignments.filter((a) => a.completed).length
    const urgent = assignments.filter((a) => !a.completed && getUrgencyLevel(a.dueDate) === "urgent").length
    const overdue = assignments.filter((a) => !a.completed && getUrgencyLevel(a.dueDate) === "overdue").length
  
    return { total, completed, urgent, overdue }
  }
  
  // Update stats display
  function updateStats() {
    const stats = calculateStats()
  
    document.getElementById("total-count").textContent = stats.total
    document.getElementById("completed-count").textContent = stats.completed
    document.getElementById("urgent-count").textContent = stats.urgent
    document.getElementById("overdue-count").textContent = stats.overdue
  
    // Update filter button counts
    document.getElementById("all-count").textContent = stats.total
    document.getElementById("pending-count").textContent = stats.total - stats.completed
    document.getElementById("completed-filter-count").textContent = stats.completed
  }
  
  // Filter assignments
  function getFilteredAssignments() {
    return assignments
      .filter((assignment) => {
        if (currentFilter === "pending") return !assignment.completed
        if (currentFilter === "completed") return assignment.completed
        return true
      })
      .sort((a, b) => {
        // Sort by completion status first (incomplete first), then by due date
        if (a.completed !== b.completed) {
          return a.completed ? 1 : -1
        }
        return a.dueDate.getTime() - b.dueDate.getTime()
      })
  }
  
  // Create assignment HTML
  function createAssignmentHTML(assignment) {
    const urgency = getUrgencyLevel(assignment.dueDate)
    const urgencyClass = getUrgencyClass(urgency, assignment.completed)
    const platformClass = getPlatformClass(assignment.platform)
  
    return `
          <div class="assignment-card ${assignment.completed ? "completed" : ""}" data-id="${assignment.id}">
              <div class="assignment-content">
                  <input type="checkbox" class="assignment-checkbox" ${assignment.completed ? "checked" : ""} 
                         onchange="toggleCompletion('${assignment.id}')">
                  
                  <div class="assignment-main">
                      <div class="assignment-header">
                          <div class="assignment-info">
                              <h3 class="assignment-title ${assignment.completed ? "completed" : ""}">${assignment.title}</h3>
                              <p class="assignment-course">${assignment.course}</p>
                              ${assignment.description ? `<p class="assignment-description">${assignment.description}</p>` : ""}
                          </div>
                          
                          <div class="assignment-badges">
                              <div class="urgency-badge ${urgencyClass}">
                                  ${assignment.completed ? "Completed" : formatTimeRemaining(assignment.dueDate)}
                              </div>
                              <div class="platform-indicator ${platformClass}" title="${assignment.platform}"></div>
                          </div>
                      </div>
                      
                      <div class="assignment-meta">
                          <div class="meta-item">
                              📅 ${assignment.dueDate.toLocaleDateString()} at ${assignment.dueDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                          </div>
                          <div class="meta-item">
                              📚 ${assignment.platform}
                          </div>
                          <div class="type-badge">
                              ${assignment.type}
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      `
  }
  
  // Render assignments
  function renderAssignments() {
    const container = document.getElementById("assignments-container")
    const emptyState = document.getElementById("empty-state")
    const filteredAssignments = getFilteredAssignments()
  
    if (filteredAssignments.length === 0) {
      container.innerHTML = ""
      emptyState.classList.remove("hidden")
  
      // Update empty state message based on filter
      const emptyTitle = document.querySelector(".empty-title")
      const emptyDescription = document.querySelector(".empty-description")
  
      if (currentFilter === "completed") {
        emptyTitle.textContent = "No completed assignments"
        emptyDescription.textContent = "Complete some assignments to see them here."
      } else {
        emptyTitle.textContent = "All caught up!"
        emptyDescription.textContent = "You have no pending assignments. Great work!"
      }
    } else {
      emptyState.classList.add("hidden")
      container.innerHTML = filteredAssignments.map(createAssignmentHTML).join("")
    }
  }
  
  // Toggle assignment completion
  function toggleCompletion(id) {
    assignments = assignments.map((assignment) =>
      assignment.id === id ? { ...assignment, completed: !assignment.completed } : assignment,
    )
  
    updateStats()
    renderAssignments()
  }
  
  // Set up filter buttons
  function setupFilterButtons() {
    const filterButtons = document.querySelectorAll(".filter-btn")
  
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        // Remove active class from all buttons
        filterButtons.forEach((btn) => btn.classList.remove("active"))
  
        // Add active class to clicked button
        button.classList.add("active")
  
        // Update current filter
        currentFilter = button.dataset.filter
  
        // Re-render assignments
        renderAssignments()
      })
    })
  }
  
  // Initialize the application
  function init() {
    updateStats()
    renderAssignments()
    setupFilterButtons()
  }
  
  // Make toggleCompletion available globally
  window.toggleCompletion = toggleCompletion
  
  // Start the application when DOM is loaded
  document.addEventListener("DOMContentLoaded", init)
  