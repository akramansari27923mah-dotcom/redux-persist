import LoginForm from './components/LoginForm'
import { Provider } from 'react-redux'
import store from './redux/store'
import { persistStore } from "redux-persist";
import { PersistGate } from 'redux-persist/integration/react';

const persist = persistStore(store)
const App = () => {
  return (
      <Provider store={store}>
        <PersistGate persistor={persist}>
          <LoginForm />
        </PersistGate>
      </Provider>
  )
}

export default App