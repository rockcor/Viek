# Process Developer Feedback Skill

## Purpose
This skill processes developer feedback from the VieK feedback system and helps implement requested improvements. It reads pending developer feedback, checks if issues have been addressed, and marks them as implemented.

## When to Use
- User says "process developer feedback" or "update according to feedback"
- User wants to review pending module improvements
- User asks to check what needs to be updated

## Workflow

### Step 1: Load Pending Feedback
Read the feedback data file at `/home/ubuntu/ViSP/viek/data/feedback.json`

Look for developer feedback entries where:
- `feedback_type` is "developer"
- `rating` is less than 5 (5-star means satisfied, skip those)
- `implemented` is false

### Step 2: Group by Topic
Organize pending feedback by topic_id. For each topic, list:
- Topic name and path
- All pending feedback comments
- Star ratings given

### Step 3: For Each Topic with Pending Feedback

1. **Read the relevant source files** for that topic/module
2. **Analyze each feedback comment** to understand what improvement is requested
3. **Check if the issue has been addressed** by examining the current code
4. **If not addressed**: Propose and implement the fix
5. **If already addressed**: Mark feedback as implemented

### Step 4: Update Feedback Status
After implementing changes or verifying they exist, update the feedback.json:
- Set `implemented: true` for addressed feedback
- Add `implemented_date` with current date

## Example Feedback Entry
```json
{
  "id": 1,
  "user": "Developer",
  "rating": 3,
  "comment": "Need to add keyboard shortcuts for the sorting visualization",
  "date": "2026-02-03",
  "feedback_type": "developer",
  "topic_id": "sorting-algorithms",
  "topic_name": "Sorting Algorithms",
  "helpful": 0,
  "implemented": false
}
```

## Skip Conditions
- Skip topics where developer has given 5 stars (fully satisfied)
- Skip feedback already marked as `implemented: true`
- Skip user feedback (only process developer feedback)

## File Locations
- Feedback data: `/home/ubuntu/ViSP/viek/data/feedback.json`
- Frontend modules: `/home/ubuntu/ViSP/viek/frontend/src/domains/`
- Backend routes: `/home/ubuntu/ViSP/viek/backend/api/routes/`

## Output
After processing, report:
1. Number of feedback items processed
2. Changes made to each module
3. Feedback items marked as implemented
4. Any feedback that couldn't be addressed (explain why)

## Commands
To manually check feedback via API (if backend is running):
```bash
curl http://localhost:8000/feedback/developer/pending
```

To get overall stats:
```bash
curl http://localhost:8000/feedback/stats
```
