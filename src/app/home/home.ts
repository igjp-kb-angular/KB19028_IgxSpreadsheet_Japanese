import { Component } from '@angular/core';
import { Localization } from 'igniteui-angular-core';
import { IgxExcelModule } from 'igniteui-angular-excel';
import { IgxSpreadsheetModule, SpreadsheetLocaleJa, UndoLocaleJa } from 'igniteui-angular-spreadsheet';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
  imports: [IgxExcelModule, IgxSpreadsheetModule],
})
export class Home {
  constructor() {
    // IgxSpreadsheetModule の初期化で英語リソースが "spreadsheet" / "undo" に登録されるため、
    // その後(コンポーネント生成時)に日本語リソースで上書きする。
    Localization.register('spreadsheet', new SpreadsheetLocaleJa());
    Localization.register('undo', new UndoLocaleJa());
  }
}
