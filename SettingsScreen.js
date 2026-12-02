import React, { Component } from 'react';
import { StyleSheet, Text, View, TextInput } from 'react-native';
import moment from 'moment';

import DateTimeField from './DateTimeField';
import TimeStore from './TimeStore';
import { strings } from './locales/i18n';

export default class SettingsScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      date: moment().format('YYYY-MM-DD'),
      time: moment().format('HH:mm'),
      feedingInterval: '180',
    };
  }

  async componentDidMount() {
    const settings = await TimeStore.getSettings();
    const date = moment(settings.birthday || new Date());
    this.setState({
      date: date.format('YYYY-MM-DD'),
      time: date.format('HH:mm'),
      feedingInterval: String(settings.feedingInterval),
    });

    this.beforeRemoveUnsubscribe = this.props.navigation.addListener(
      'beforeRemove',
      async () => {
        await this.saveSettings();
      },
    );
  }

  componentWillUnmount() {
    if (this.beforeRemoveUnsubscribe) {
      this.beforeRemoveUnsubscribe();
    }
  }

  async saveSettings() {
    const settings = await TimeStore.getSettings();
    const timeJson = moment(
      `${this.state.date} ${this.state.time}`,
      'YYYY-MM-DD HH:mm',
    ).toJSON();
    settings.birthday = timeJson;
    const intervalValue = parseInt(this.state.feedingInterval, 10);
    settings.feedingInterval =
      Number.isFinite(intervalValue) && intervalValue > 0 ? intervalValue : 180;
    await TimeStore.storeSettings(settings);
  }

  render() {
    const pickerDate = moment(
      `${this.state.date} ${this.state.time}`,
      'YYYY-MM-DD HH:mm',
    ).toDate();

    return (
      <View style={styles.container}>
        <View style={styles.pickerContainer}>
          <View style={styles.inputRow}>
            <Text>{strings('settings.birthday')}</Text>
            <DateTimeField
              style={styles.datePicker}
              mode="date"
              value={pickerDate}
              displayValue={this.state.date}
              placeholder={strings('settings.birthday')}
              onChange={(selectedDate) => {
                this.setState(
                  { date: moment(selectedDate).format('YYYY-MM-DD') },
                  () => this.saveSettings(),
                );
              }}
            />
          </View>
          <View style={styles.inputRow}>
            <Text>{strings('settings.birthTime')}</Text>
            <DateTimeField
              style={styles.datePicker}
              mode="time"
              value={pickerDate}
              displayValue={this.state.time}
              placeholder={strings('settings.birthTime')}
              onChange={(selectedDate) => {
                this.setState(
                  { time: moment(selectedDate).format('HH:mm') },
                  () => this.saveSettings(),
                );
              }}
            />
          </View>
        </View>
        <View style={styles.inputRow}>
          <Text style={styles.intervalDescription}>
            {strings('settings.feedingInterval')}
          </Text>
          <TextInput
            style={styles.intervalInput}
            keyboardType="numeric"
            maxLength={3}
            onChangeText={(interval) => {
              this.setState({ feedingInterval: interval }, () =>
                this.saveSettings(),
              );
            }}
            value={this.state.feedingInterval}
          />
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'stretch',
    backgroundColor: '#FFFFFF',
  },
  pickerContainer: {
    alignItems: 'center',
  },
  datePicker: {
    width: 200,
    padding: 10,
  },
  intervalDescription: {
    paddingRight: 20,
  },
  intervalInput: {
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    minWidth: 50,
    textAlign: 'center',
    color: '#000',
  },
  inputRow: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    padding: 10,
  },
});
