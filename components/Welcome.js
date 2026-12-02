import { Text, Button } from 'react-native';

const Welcome = ({ user, setUser, setAlert }) => {
  return (
    <>
      <Text style={{ paddingBottom: 12 }}>{`Welcome, ${user}`}</Text>
      <Button
        title="Log out"
        onPress={() => {
          setUser(null);
          setAlert(null);
        }}
      />
    </>
  );
};

export default Welcome;
