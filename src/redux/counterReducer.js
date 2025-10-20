import { DECREMENT, INCREMENT, RESET } from "./counterAction"

const initialState = {
    count: 0,
}
export const counterReducer = (state = initialState, action) => {
    console.log('Action dispatched:', action);

    switch (action.type) {
        case INCREMENT:
            console.log('Incrementing count');
            return {
                ...state,
                count: state.count + 1,
            }
        case DECREMENT:
            return {
                ...state,
                count: state.count - 1,
            }
        case RESET:
            return {
                ...state,
                count: 0,
            }
        default:
            return state
    }
}