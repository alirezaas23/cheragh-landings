import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	userAnswers: [],
};

const answersSlice = createSlice({
	name: "answers",
	initialState: initialState,
	reducers: {
		setAnswer: (state, action) => {
			const target = state.userAnswers.find((item) => item.topicTitle === action.payload.topicTitle);
			if (target) {
				target.answers.push(action.payload.answer);
			} else {
				const newUserAnswer = {
					topicTitle: action.payload.topicTitle,
					answers: [
						{
							questionId: action.payload.answer.questionId,
							answerId: action.payload.answer.answerId,
						},
					],
				};

				state.userAnswers.push(newUserAnswer);
			}
		},
		removeLastAnswer: (state, action) => {
			const target = state.userAnswers.find((item) => item.topicTitle === action.payload);
			if (target) {
				target.answers.pop();
			}
		},
	},
});

export const { setAnswer, removeLastAnswer } = answersSlice.actions;
export default answersSlice.reducer;
