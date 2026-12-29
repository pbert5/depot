import { useState } from 'react';
import { Bookmark, Check, Plus } from 'lucide-react';
import { Button, Card, IconButton, StatCard, Tabs, Tag, ToggleSwitch } from '@/components/ui';
import { Choices } from './choices';
import type { ControlProps } from './theme-controls';

const ElementControls = ({ value, change }: ControlProps) => {
  const [added, setAdded] = useState(false);
  const [marked, setMarked] = useState(false);
  const [enabled, setEnabled] = useState(true);

  return (
    <>
      <div className="studio-sample">
        <Card padding="sm" className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <Card.Title>Intercessor Squad</Card.Title>
            <IconButton
              aria-label="Bookmark sample"
              aria-pressed={marked}
              size="sm"
              onClick={() => setMarked(!marked)}
            >
              <Bookmark size={17} fill={marked ? 'currentColor' : 'none'} />
            </IconButton>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" aria-pressed={added} onClick={() => setAdded(!added)}>
              {added ? <Check size={16} /> : <Plus size={16} />}
              {added ? 'Added' : 'Add unit'}
            </Button>
            <Tag size="sm" variant="primary">
              Infantry
            </Tag>
          </div>
        </Card>
      </div>
      <Choices
        label="Cards"
        options={['outlined', 'filled', 'elevated']}
        value={value.cards}
        onChange={(cards) => change({ cards })}
      />
      <Choices
        label="Primary buttons"
        options={['filled', 'tonal', 'outlined']}
        value={value.buttons}
        onChange={(buttons) => change({ buttons })}
      />
      <Choices
        label="Button shape"
        options={['pill', 'rounded', 'square']}
        value={value.buttonShape}
        onChange={(buttonShape) => change({ buttonShape })}
      />
      <Choices
        label="Icon buttons"
        options={['plain', 'tonal', 'outlined']}
        value={value.icons}
        onChange={(icons) => change({ icons })}
      />
      <Choices
        label="Chips & tags"
        options={['rounded', 'pill', 'square']}
        value={value.chips}
        onChange={(chips) => change({ chips })}
      />

      <div className="studio-sample flex flex-col gap-4">
        <input className="input-base" aria-label="Sample text field" placeholder="Unit name" />
        <ToggleSwitch label="Show details" enabled={enabled} onChange={setEnabled} />
        <Tabs tabs={['Profile', 'Wargear']}>
          <div className="grid grid-cols-3 gap-1">
            <StatCard label="M" value={'6"'} />
            <StatCard label="T" value="4" />
            <StatCard label="Sv" value="3+" />
          </div>
          <table className="war-table w-full text-center text-xs">
            <thead>
              <tr>
                <th>Weapon</th>
                <th>Range</th>
                <th>A</th>
                <th>S</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Bolt rifle</td>
                <td>24″</td>
                <td>2</td>
                <td>4</td>
              </tr>
              <tr>
                <td>Bolt pistol</td>
                <td>12″</td>
                <td>1</td>
                <td>4</td>
              </tr>
            </tbody>
          </table>
        </Tabs>
      </div>
      <Choices
        label="Text fields"
        options={['outlined', 'filled', 'pill']}
        value={value.fields}
        onChange={(fields) => change({ fields })}
      />
      <Choices
        label="Switches"
        options={['standard', 'check', 'square']}
        value={value.switches}
        onChange={(switches) => change({ switches })}
      />
      <Choices
        label="Tabs"
        options={['underline', 'tonal', 'outlined']}
        value={value.tabs}
        onChange={(tabs) => change({ tabs })}
      />
      <Choices
        label="Stat cells"
        options={['tonal', 'outlined', 'stripe']}
        value={value.stats}
        onChange={(stats) => change({ stats })}
      />
      <Choices
        label="Wargear tables"
        options={['lined', 'striped', 'tonal']}
        value={value.tables}
        onChange={(tables) => change({ tables })}
      />
      <Choices
        label="Navigation"
        options={['tonal', 'filled', 'rail']}
        value={value.navigation}
        onChange={(navigation) => change({ navigation })}
      />
      <Choices
        label="Section titles"
        options={['title', 'label', 'mono']}
        value={value.headings}
        onChange={(headings) => change({ headings })}
      />
      <Choices
        label="Quick access icons"
        options={['varied', 'accent', 'plain']}
        value={value.shortcuts}
        onChange={(shortcuts) => change({ shortcuts })}
      />
      <Choices
        label="Home banner"
        options={['sentinel', 'classic', 'solid']}
        value={value.banner}
        onChange={(banner) => change({ banner })}
      />
    </>
  );
};

export default ElementControls;
