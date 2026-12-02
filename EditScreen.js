import React, { Component } from 'react';
import { StyleSheet, View, Button } from 'react-native';
import moment from 'moment';
import _ from 'lodash';

import DateTimeField from './DateTimeField';
import TimeStore from './TimeStore';
import { strings } from './locales/i18n';

export default class EditScreen extends Component {
  constructor(props) {
    super(props);
    const timeParam = this.props.route.params.time;
    const date = moment(timeParam.time);
    this.state = {
      date: date.format('YYYY-MM-DD'),
      time: date.format('HH:mm'),
    };
  }

  render() {
    const pickerDate = moment(
      `${this.state.date} ${this.state.time}`,
      'YYYY-MM-DD HH:mm',
    ).toDate();

    return (
      <View style={styles.container}>
        <View style={styles.pickerContainer}>
          <DateTimeField
            style={styles.datePicker}
            mode="date"
            value={pickerDate}
            displayValue={this.state.date}
            placeholder="Select date"
            onChange={(selectedDate) => {
              this.setState({
                date: moment(selectedDate).format('YYYY-MM-DD'),
              });
            }}
          />
          <DateTimeField
            style={styles.datePicker}
            mode="time"
            value={pickerDate}
            displayValue={this.state.time}
            placeholder="Select time"
            onChange={(selectedDate) => {
              this.setState({ time: moment(selectedDate).format('HH:mm') });
            }}
          />
        </View>
        <View style={styles.buttonBar}>
          <Button
            title={strings('edit.delete')}
            onPress={this.deleteTime.bind(this)}
          />
          <Button
            title={strings('edit.save')}
            onPress={this.updateTime.bind(this)}
          />
        </View>
      </View>
    );
  }

  async deleteTime() {
    const data = await TimeStore.readData();
    const time = this.props.route.params.time;
    const index = _.findIndex(data, { time: time.time, type: time.type });
    if (index !== -1) {
      data.splice(index, 1);
    }
    await TimeStore.storeData(data);
    this.props.navigation.goBack();
  }

  async updateTime() {
    const data = await TimeStore.readData();

    // Delete old
    const time = this.props.route.params.time;
    const index = _.findIndex(data, { time: time.time, type: time.type });
    if (index !== -1) {
      data.splice(index, 1);
    }

    // Add new
    const timeJson = moment(
      `${this.state.date} ${this.state.time}:00.${this.getRandomMilliseconds()}`,
      'YYYY-MM-DD HH:mm:ss.SSS',
    ).toJSON();

    data.push({ type: time.type, time: timeJson });

    await TimeStore.storeData(data);
    this.props.navigation.goBack();
  }

  // Since we use timestamp as a kind of "key",
  // let's make sure we don't collide easily when defining times manually
  getRandomMilliseconds() {
    return Math.floor(Math.random() * 900) + 100;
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
  buttonBar: {
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
});
