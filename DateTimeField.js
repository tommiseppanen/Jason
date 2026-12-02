import React, { useState } from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

/**
 * Cross-platform date/time picker field wrapping @react-native-community/datetimepicker.
 */
export default function DateTimeField({
  mode,
  value,
  displayValue,
  placeholder,
  onChange,
  style,
}) {
  const [showPicker, setShowPicker] = useState(false);

  const handleChange = (event, selectedDate) => {
    if (Platform.OS === 'android') {
      setShowPicker(false);
    }
    if (event.type === 'set' && selectedDate) {
      onChange(selectedDate);
    }
  };

  if (Platform.OS === 'ios') {
    return (
      <View style={[styles.container, style]}>
        <DateTimePicker
          value={value}
          mode={mode}
          is24Hour={true}
          display="compact"
          onChange={handleChange}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity
        style={styles.button}
        onPress={() => setShowPicker(true)}
      >
        <Text style={styles.text}>{displayValue || placeholder}</Text>
      </TouchableOpacity>
      {showPicker && (
        <DateTimePicker
          value={value}
          mode={mode}
          is24Hour={true}
          display="default"
          onChange={handleChange}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 200,
    padding: 10,
  },
  button: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 4,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  text: {
    color: '#333',
    fontSize: 14,
  },
});
